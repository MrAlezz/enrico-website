function getCookie(request: Request, name: string) {
  return request.headers.get('Cookie')
    ?.split(';')
    .map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export const onRequestGet: PagesFunction = async context => {
  const adminCookie = getCookie(context.request, 'admin_access');
  if (adminCookie === 'authenticated') {
    return Response.json({ authenticated: true, login: 'Admin locale' });
  }

  const token = getCookie(context.request, 'github_access_token');
  if (!token) return new Response('Non autenticato', { status: 401 });

  const response = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
  });
  if (!response.ok) return new Response('Sessione non valida', { status: 401 });

  const user = await response.json();
  return Response.json({ authenticated: true, login: user.login });
};
