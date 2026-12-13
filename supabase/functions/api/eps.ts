// =====================================================================
//  উদ্যোক্তা গ্রাফিক্স AI — EPS (Easy Payment System) Handler
// =====================================================================

export interface EpsConfig {
  merchantId: string;
  storeId: string;
  user: string;
  pass: string;
  key: string;
  mode: 'sandbox' | 'live';
  base: string;
  ready: boolean;
  email?: string;
  defaultPhone?: string;
}

const EPS_BASE = {
  sandbox: 'https://sandboxpgapi.eps.com.bd',
  live: 'https://pgapi.eps.com.bd'
};

// মেমোরি ক্যাশ (৩০ মিনিট মেয়াদে টোকেন ক্যাশ রাখার জন্য)
let tokenCache: { token: string; expiresAt: number; mode: string } | null = null;

export function clearEpsTokenCache() {
  tokenCache = null;
}

export function getEpsConfig(overrideMap?: Record<string, string>): EpsConfig {
  const get = (k: string) =>
    (overrideMap && (overrideMap[k.toLowerCase()] || overrideMap[k])) ||
    Deno.env.get(k) ||
    '';

  const merchantId = get('EPS_MERCHANT_ID');
  const storeId = get('EPS_STORE_ID');
  const user = get('EPS_USERNAME');
  const pass = get('EPS_PASSWORD');
  const key = get('EPS_HASH_KEY');
  const mode = (get('EPS_MODE') || 'sandbox').toLowerCase() as 'sandbox' | 'live';

  const base = EPS_BASE[mode] || EPS_BASE.sandbox;
  const ready = Boolean(merchantId && storeId && user && pass && key);
  const email = get('EPS_EMAIL') || 'billing@uddoktagraphics.com';
  // Gmail ইউজারদের EPS পেমেন্টে customerPhone হিসেবে এই নম্বর যায় (অ্যাডমিন > পেমেন্ট ফ্লো)
  const defaultPhone = get('EPS_DEFAULT_PHONE') || '01978376462';

  return {
    merchantId,
    storeId,
    user,
    pass,
    key,
    mode: mode === 'live' ? 'live' : 'sandbox',
    base,
    ready,
    email,
    defaultPhone
  };
}

/**
 * EPS HMAC-SHA512 সিগনেচার হ্যাশ তৈরি (Web Crypto API)
 */
export async function epsHash(data: string, key: string): Promise<string> {
  const enc = new TextEncoder();
  const keyData = enc.encode(key);
  const messageData = enc.encode(data);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-512' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
  const bytes = new Uint8Array(signature);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * EPS এন্ডপয়েন্টে অথেনটিকেটেড রিকোয়েস্ট পাঠায়
 */
export async function epsFetch(
  c: EpsConfig,
  method: 'GET' | 'POST',
  path: string,
  hashData: string,
  body?: any,
  token?: string
) {
  const hash = await epsHash(hashData, c.key);
  const headers: Record<string, string> = {
    'x-hash': hash,
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const opt: RequestInit = {
    method,
    headers
  };

  if (body) {
    opt.body = JSON.stringify(body);
  }

  const res = await fetch(c.base + path, opt);
  const text = await res.text();

  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`EPS থেকে ভুল উত্তর (কোড ${res.status}): ${text.slice(0, 100)}`);
  }

  if (res.status >= 300) {
    const err: any = new Error(
      `EPS সমস্যা (কোড ${res.status}): ${json.ErrorMessage || json.message || text.slice(0, 120)}`
    );
    err.status = res.status;
    throw err;
  }

  return json;
}

async function epsAuthFetch(
  c: EpsConfig,
  method: 'GET' | 'POST',
  path: string,
  hashData: string,
  body?: any
) {
  let token = await getEpsToken(c);
  try {
    return await epsFetch(c, method, path, hashData, body, token);
  } catch (e: any) {
    if (e && e.status === 401) {
      clearEpsTokenCache();
      token = await getEpsToken(c);
      return await epsFetch(c, method, path, hashData, body, token);
    }
    throw e;
  }
}

/**
 * EPS অথেনটিকেশন টোকেন আনে (৩০ মিনিট মেমোরি ক্যাশ)
 */
export async function getEpsToken(c: EpsConfig): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.mode === c.mode && tokenCache.expiresAt > now) {
    return tokenCache.token;
  }

  const res = await epsFetch(c, 'POST', '/v1/Auth/GetToken', c.user, {
    userName: c.user,
    password: c.pass
  });

  if (!res.token) {
    throw new Error('EPS লগইন ব্যর্থ: ' + (res.errorMessage || res.ErrorMessage || 'username/password যাচাই করুন'));
  }

  // ৩০ মিনিট (১৮০০ সেকেন্ড) মেয়াদের জন্য ক্যাশ
  tokenCache = {
    token: res.token,
    expiresAt: now + 25 * 60 * 1000,
    mode: c.mode
  };

  return res.token;
}

/**
 * পেমেন্ট সেশন শুরু করে (InitializeEPS)
 */
export async function initializePayment(
  c: EpsConfig,
  tx: string,
  price: number,
  member: { phone: string; brand?: string; email?: string },
  returnUrl: string,
  clientIp?: string
) {
  if (!c.ready) {
    throw new Error('EPS সেটিংস কনফিগার করা নেই');
  }

  const rawId = String(member.phone || '').trim();
  const isEmailId = rawId.includes('@');
  const memberEmail = String(member.email || (isEmailId ? rawId : '')).trim();
  const custPhone = isEmailId ? (c.defaultPhone || '01978376462') : rawId;
  const custEmail = memberEmail || c.email || Deno.env.get('EPS_EMAIL') || 'billing@uddoktagraphics.com';
  const custName = member.brand || (isEmailId ? 'Customer ' + rawId.split('@')[0].slice(0, 20) : 'Customer ' + rawId.slice(-4));

  const body = {
    merchantId: c.merchantId,
    storeId: c.storeId,
    CustomerOrderId: 'UG' + tx,
    merchantTransactionId: tx,
    transactionTypeId: 1,
    financialEntityId: 0,
    transitionStatusId: 0,
    ipAddress: clientIp && clientIp !== 'unknown' ? clientIp : '0.0.0.0',
    version: '1',
    totalAmount: price,
    successUrl: returnUrl,
    failUrl: returnUrl,
    cancelUrl: returnUrl,
    customerName: custName,
    customerEmail: custEmail,
    customerAddress: 'Bangladesh',
    customerCity: 'Dhaka',
    customerState: 'Dhaka',
    customerPostcode: '1200',
    customerCountry: 'BD',
    customerPhone: custPhone,
    productName: 'উদ্যোক্তা গ্রাফিক্স AI মেম্বারশিপ',
    productProfile: 'general',
    productCategory: 'Membership',
    ProductList: [
      {
        ProductName: 'Membership',
        NoOfItem: '1',
        ProductProfile: 'general',
        ProductCategory: 'Membership',
        ProductPrice: String(price)
      }
    ]
  };

  const res = await epsAuthFetch(c, 'POST', '/v1/EPSEngine/InitializeEPS', tx, body);

  if (res.ErrorMessage || !res.RedirectURL) {
    throw new Error('EPS পেমেন্ট শুরু হয়নি: ' + (res.ErrorMessage || 'Redirect URL পাওয়া যায়নি'));
  }

  return {
    redirectUrl: res.RedirectURL
  };
}

/**
 * EPS লেনদেনের অবস্থা যাচাই করে
 */
export async function checkTransactionStatus(c: EpsConfig, tx: string) {
  if (!c.ready) {
    throw new Error('EPS সেটিংস কনফিগার করা নেই');
  }

  const path = `/v1/EPSEngine/CheckMerchantTransactionStatus?merchantTransactionId=${encodeURIComponent(tx)}`;
  const res = await epsAuthFetch(c, 'GET', path, tx, null);

  return res;
}

function ipnKeyBytes(secretKey: string): Uint8Array {
  const raw = new TextEncoder().encode(String(secretKey || ''));
  const out = new Uint8Array(32);
  out.set(raw.subarray(0, 32));
  return out;
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function bytesToB64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

/**
 * EPS IPN AES-256-CBC ডিক্রিপশন (Format: base64IV:base64CipherText)
 */
export async function decryptIpnData(encryptedData: string, secretKey: string): Promise<any> {
  const parts = String(encryptedData || '').split(':');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new Error('Invalid encrypted data format');
  }
  const iv = b64ToBytes(parts[0]);
  const cipher = b64ToBytes(parts[1]);
  if (iv.byteLength !== 16) throw new Error('Invalid IV length');

  const key = await crypto.subtle.importKey('raw', ipnKeyBytes(secretKey), { name: 'AES-CBC' }, false, ['decrypt']);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, key, cipher);
  const jsonStr = new TextDecoder().decode(plainBuf);
  return JSON.parse(jsonStr);
}

/**
 * EPS IPN টেস্টের জন্য AES-256-CBC এনক্রিপশন
 */
export async function encryptIpnData(payload: any, secretKey: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', ipnKeyBytes(secretKey), { name: 'AES-CBC' }, false, ['encrypt']);
  const plain = new TextEncoder().encode(JSON.stringify(payload));
  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, key, plain);
  return `${bytesToB64(iv)}:${bytesToB64(new Uint8Array(cipherBuf))}`;
}
