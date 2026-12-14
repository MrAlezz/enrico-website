const encoder = new TextEncoder();
const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;

export function getCookie(request: Request, name: string) {
  return request.headers.get('Cookie')
    ?.split(';')
    .map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export function hasStrongAdminSessionSecret(secret?: string): secret is string {
  return Boolean(secret && encoder.encode(secret).byteLength >= 32);
}

function base64UrlEncode(bytes: Uint8Array) {
  let binary = '';
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value: string) {
  try {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    return Uint8Array.from(atob(padded), character => character.charCodeAt(0));
  } catch {
    return null;
  }
}

async function getSigningKey(secret: string) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function createAdminSession(secret: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL_SECONDS;
  const key = await getSigningKey(secret);
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`admin:${expiresAt}`)
  );
  return `${expiresAt}.${base64UrlEncode(new Uint8Array(signature))}`;
}

export async function hasValidAdminSession(request: Request, secret?: string) {
  if (!hasStrongAdminSessionSecret(secret)) return false;

  const value = getCookie(request, 'admin_session');
  if (!value) return false;

  const [expiresAtValue, signatureValue, ...extra] = value.split('.');
  const expiresAt = Number(expiresAtValue);
  const signature = signatureValue ? base64UrlDecode(signatureValue) : null;
  const now = Math.floor(Date.now() / 1000);
  if (
    extra.length ||
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= now ||
    expiresAt > now + ADMIN_SESSION_TTL_SECONDS ||
    !signature
  ) return false;

  const key = await getSigningKey(secret);
  return crypto.subtle.verify(
    'HMAC',
    key,
    signature,
    encoder.encode(`admin:${expiresAt}`)
  );
}

export async function getAuthorizedGithubLogin(token: string, allowedLogin?: string) {
  if (!allowedLogin?.trim()) return null;

  const response = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
  });
  if (!response.ok) return null;

  const user: { login?: unknown } = await response.json();
  if (typeof user.login !== 'string') return null;
  return user.login.toLowerCase() === allowedLogin.trim().replace(/^@/, '').toLowerCase()
    ? user.login
    : null;
}

export function secureCookie() {
  return '; Secure';
}
