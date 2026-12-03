// Send anyone who lands on the pages.dev copy of the book to the real address.
// systemology.com/pdf/* is served by the systemology-pdf-router Worker, which fetches
// this project. Cloudflare adds a CF-Worker header to every Worker subrequest, so those
// requests pass straight through. Direct visits (people, Google, AI search tools) get a
// 301 to the matching page on www.systemology.com/pdf/.
export async function onRequest(context) {
  const { request } = context;
  if (request.headers.get("cf-worker")) return context.next();
  const url = new URL(request.url);
  if (!url.hostname.endsWith("systemology-book.pages.dev")) return context.next();
  return Response.redirect("https://www.systemology.com/pdf" + url.pathname + url.search, 301);
}
