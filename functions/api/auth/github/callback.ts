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
  if (!clientId || !clientSecret) {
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
  const tokenData = await tokenResponse.json();
  if (!tokenData.access_token) {
    return Response.redirect('/admin.html?oauth_error=denied', 302);
  }

  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/admin.html',
      'Set-Cookie': `github_access_token=${tokenData.access_token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${secure}`,
      'X-Robots-Tag': 'noindex'
    }
  });
};
