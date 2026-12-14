import { secureCookie } from '../../../utils/security';

export const onRequestGet: PagesFunction = async context => {
  const secure = secureCookie();
  const headers = new Headers({ Location: '/admin.html' });
  headers.append('Set-Cookie', `github_access_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  headers.append('Set-Cookie', `admin_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`);
  headers.append('Set-Cookie', `admin_access=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  headers.append('Set-Cookie', `github_oauth_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  headers.set('Cache-Control', 'no-store');
  return new Response(null, {
    status: 302,
    headers
  });
};
