import {
  createAdminSession,
  hasStrongAdminSessionSecret,
  secureCookie
} from '../../utils/security';

export const onRequestPost: PagesFunction = async context => {
  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return Response.json({ message: 'Richiesta non valida.' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ message: 'Richiesta non valida.' }, { status: 400 });
  }
  const credentials = body as Record<string, unknown>;
  const username = typeof credentials.username === 'string' ? credentials.username : '';
  const password = typeof credentials.password === 'string' ? credentials.password : '';

  const expectedUsername = context.env.ADMIN_USERNAME;
  const expectedPassword = context.env.ADMIN_PASSWORD;
  const sessionSecret = context.env.ADMIN_SESSION_SECRET;
  if (
    !expectedUsername ||
    !expectedPassword ||
    new TextEncoder().encode(expectedPassword).byteLength < 12 ||
    !hasStrongAdminSessionSecret(sessionSecret) ||
    !context.env.ADMIN_GITHUB_TOKEN
  ) {
    return Response.json({ message: 'Accesso amministratore non configurato.' }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  if (username !== expectedUsername || password !== expectedPassword) {
    return Response.json({ message: 'Nome utente o password non validi.' }, {
      status: 401,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  const session = await createAdminSession(sessionSecret);
  const secure = secureCookie();
  return new Response(null, {
    status: 204,
    headers: {
      'Set-Cookie': `admin_session=${session}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800${secure}`,
      'Cache-Control': 'no-store'
    }
  });
};
