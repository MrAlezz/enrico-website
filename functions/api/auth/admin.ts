function secureCookie(request: Request) {
  return new URL(request.url).protocol === 'https:' ? '; Secure' : '';
}

export const onRequestPost: PagesFunction = async context => {
  const body = await context.request.json();
  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';

  const expectedUsername = context.env.ADMIN_USERNAME || 'admin';
  const expectedPassword = context.env.ADMIN_PASSWORD || 'admin';
  if (username !== expectedUsername || password !== expectedPassword) {
    return Response.json({ message: 'Nome utente o password non validi.' }, { status: 401 });
  }

  const secure = secureCookie(context.request);
  return new Response(null, {
    status: 204,
    headers: {
      'Set-Cookie': `admin_access=authenticated; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800${secure}`,
      'Cache-Control': 'no-store'
    }
  });
};
