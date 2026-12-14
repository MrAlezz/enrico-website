import { secureCookie } from '../../utils/security';

export const onRequestGet: PagesFunction = async context => {
  const clientId = context.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new Response('GitHub OAuth non configurato.', { status: 503 });
  }

  const state = crypto.randomUUID();
  const callbackUrl = `${new URL(context.request.url).origin}/api/auth/github/callback`;
  const authorizeUrl = new URL('https://github.com/login/oauth/authorize');
  authorizeUrl.searchParams.set('client_id', clientId);
  authorizeUrl.searchParams.set('redirect_uri', callbackUrl);
  authorizeUrl.searchParams.set('scope', 'repo');
  authorizeUrl.searchParams.set('state', state);

  const secure = secureCookie();
  return new Response(null, {
    status: 302,
    headers: {
      Location: authorizeUrl.toString(),
      'Set-Cookie': `github_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
      'Cache-Control': 'no-store'
    }
  });
};
