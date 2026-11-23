export const onRequestGet: PagesFunction = async context => {
  const secure = new URL(context.request.url).protocol === 'https:' ? '; Secure' : '';
  const headers = new Headers({ Location: '/admin.html' });
  headers.append('Set-Cookie', `github_access_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  headers.append('Set-Cookie', `admin_access=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  return new Response(null, {
    status: 302,
    headers
  });
};
