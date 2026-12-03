// Keep the pages.dev copy of the book out of search results.
// systemology.com/pdf/ is served by the systemology-pdf-router Worker, which fetches
// this project. Worker subrequests carry a CF-Worker header, so those responses stay
// indexable. Direct visits to systemology-book.pages.dev get X-Robots-Tag: noindex.
export async function onRequest(context) {
  const response = await context.next();
  if (context.request.headers.get("cf-worker")) return response;
  const out = new Response(response.body, response);
  out.headers.set("X-Robots-Tag", "noindex");
  return out;
}
