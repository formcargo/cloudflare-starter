// Puts the address you entered in Cloudflare (FORMCARGO_FORM) into your forms.
// The browser sends each form straight to FormCargo; nothing passes through here.
const PLACEHOLDER = "https://in.formcargo.com/YOUR_FORM_ID";

export default {
  async fetch(request, env) {
    const address = env.FORMCARGO_FORM?.trim();
    const isPage = !/\.(?!html?$)\w+$/i.test(new URL(request.url).pathname);
    if (!address || address === PLACEHOLDER || !isPage)
      return env.ASSETS.fetch(request);

    // Skip the browser's saved copy, which may still have the old address.
    const fresh = new Request(request);
    fresh.headers.delete("If-None-Match");
    const page = await env.ASSETS.fetch(fresh);
    if (!page.headers.get("Content-Type")?.includes("text/html")) return page;

    const headers = new Headers(page.headers);
    headers.delete("ETag");
    return new HTMLRewriter()
      .on(`form[action="${PLACEHOLDER}"]`, {
        element: (form) => void form.setAttribute("action", address),
      })
      .transform(new Response(page.body, { status: page.status, headers }));
  },
};
