import { getAuthorizedGithubLogin, secureCookie } from '../../../utils/security';

export const onRequestGet: PagesFunction = async context => {
  const url = new URL(context.request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookieState = context.request.headers.get('Cookie')?.match(/(?:^|;\s*)github_oauth_state=([^;]+)/)?.[1];

  if (!code || !state || !cookieState || state !== cookieState) {
    return Response.redirect('/admin.html?oauth_error=invalid_state', 302);
  }

  const clientId = context.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = context.env.GITHUB_OAUTH_CLIENT_SECRET;
  const allowedLogin = context.env.ADMIN_GITHUB_LOGIN;
  if (!clientId || !clientSecret || !allowedLogin) {
    return Response.redirect('/admin.html?oauth_error=configuration', 302);
  }

  const callbackUrl = `${url.origin}/api/auth/github/callback`;
  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: callbackUrl
    })
  });
  if (!tokenResponse.ok) {
    return Response.redirect('/admin.html?oauth_error=denied', 302);
  }
  const tokenData: { access_token?: unknown } = await tokenResponse.json();
  if (typeof tokenData.access_token !== 'string' || !tokenData.access_token) {
    return Response.redirect('/admin.html?oauth_error=denied', 302);
  }

  const login = await getAuthorizedGithubLogin(tokenData.access_token, allowedLogin);
  if (!login) {
    return Response.redirect('/admin.html?oauth_error=unauthorized', 302);
  }

  const secure = secureCookie();
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/admin.html',
      'Set-Cookie': `github_access_token=${tokenData.access_token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${secure}`,
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store'
    }
  });
};
