import { getAuthorizedGithubLogin, getCookie, hasValidAdminSession } from '../../utils/security';

function utf8Base64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary);
}

export const onRequest: PagesFunction = async context => {
  const isAdminSession = await hasValidAdminSession(
    context.request,
    context.env.ADMIN_SESSION_SECRET
  );
  const githubToken = getCookie(context.request, 'github_access_token');
  const token = isAdminSession ? context.env.ADMIN_GITHUB_TOKEN : githubToken;
  if (!token) {
    return new Response(
      isAdminSession
        ? 'Token GitHub amministratore non configurato.'
        : 'Autenticazione GitHub richiesta',
      { status: isAdminSession ? 503 : 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!isAdminSession) {
    if (!context.env.ADMIN_GITHUB_LOGIN) {
      return new Response('Account amministratore GitHub non configurato.', {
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
    const origin = context.request.headers.get('Origin');
    if (!origin || origin !== new URL(context.request.url).origin) {
      return new Response('Origine non autorizzata.', {
        status: 403,
        headers: { 'Cache-Control': 'no-store' }
      });
    }

    let body: { message?: unknown; content?: unknown };
    try {
      body = await context.request.json();
    } catch {
      return Response.json({ message: 'Richiesta non valida.' }, { status: 400 });
    }
    if (typeof body.content !== 'string' || body.content.length > 2_000_000) {
      return Response.json({ message: 'Contenuto non valido o troppo grande.' }, { status: 400 });
    }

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
        message: typeof body.message === 'string'
          ? body.message.slice(0, 200)
          : 'CMS: aggiorna contenuti del sito',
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
