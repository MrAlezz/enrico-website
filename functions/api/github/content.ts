function getCookie(request: Request, name: string) {
  return request.headers.get('Cookie')
    ?.split(';')
    .map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

function utf8Base64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary);
}

export const onRequest: PagesFunction = async context => {
  const adminCookie = getCookie(context.request, 'admin_access');
  const token = adminCookie === 'authenticated'
    ? context.env.ADMIN_GITHUB_TOKEN
    : getCookie(context.request, 'github_access_token');
  if (!token) {
    return new Response(
      adminCookie === 'authenticated'
        ? 'Token GitHub del fallback Admin non configurato.'
        : 'Autenticazione GitHub richiesta',
      { status: 401 }
    );
  }

  const owner = context.env.GITHUB_REPOSITORY_OWNER || 'MrAlezz';
  const repo = context.env.GITHUB_REPOSITORY_NAME || 'enrico-website';
  const branch = context.env.GITHUB_REPOSITORY_BRANCH || 'main';
  const path = 'public/data/content.json';
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${encodeURIComponent(branch)}`;

  if (context.request.method === 'GET') {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      }
    });
    const data = await response.json();
    if (!response.ok) return Response.json(data, { status: response.status });
    return Response.json({ sha: data.sha });
  }

  if (context.request.method === 'PUT') {
    const body = await context.request.json();
    const current = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      }
    });
    const currentData = await current.json();
    if (!current.ok) return Response.json(currentData, { status: current.status });

    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: body.message || 'CMS: aggiorna contenuti del sito',
        content: utf8Base64(body.content),
        sha: currentData.sha,
        branch
      })
    });
    const data = await response.json();
    if (!response.ok) return Response.json(data, { status: response.status });
    return Response.json({ published: true, commit: data.commit?.sha });
  }

  return new Response('Metodo non supportato', { status: 405 });
};
