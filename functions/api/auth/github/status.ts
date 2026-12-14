import { getAuthorizedGithubLogin, getCookie, hasValidAdminSession } from '../../../utils/security';

export const onRequestGet: PagesFunction = async context => {
  if (await hasValidAdminSession(context.request, context.env.ADMIN_SESSION_SECRET)) {
    if (!context.env.ADMIN_GITHUB_TOKEN) {
      return Response.json({ message: 'Token GitHub amministratore non configurato.' }, {
        status: 503,
        headers: { 'Cache-Control': 'no-store' }
      });
    }
    return Response.json(
      { authenticated: true, login: 'Admin locale' },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const token = getCookie(context.request, 'github_access_token');
  if (!token) {
    return new Response('Non autenticato', {
      status: 401,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
  if (!context.env.ADMIN_GITHUB_LOGIN) {
    return Response.json({ message: 'Account amministratore GitHub non configurato.' }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  const login = await getAuthorizedGithubLogin(token, context.env.ADMIN_GITHUB_LOGIN);
  if (!login) {
    return new Response('Account GitHub non autorizzato.', {
      status: 403,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
  return Response.json(
    { authenticated: true, login },
    { headers: { 'Cache-Control': 'no-store' } }
  );
};
