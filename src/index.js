// Puts the address you entered in Cloudflare (FORMCARGO_FORM) into your forms.
// The browser sends each form straight to FormCargo; nothing passes through here.
const PLACEHOLDER = "https://in.formcargo.com/YOUR_FORM_ID";
const NOTICE = `<p class="setup-notice" role="alert"><strong>This form isn’t connected yet.</strong> In Cloudflare, open this Worker’s Settings and, under Variables and Secrets, set <code>FORMCARGO_FORM</code> to your form’s address. It starts with <code>https://in.formcargo.com/</code> and is in the form’s Setup tab.</p>`;

// Finds the address in what was pasted: on its own, without https://, or
// inside the whole form code. Anything else gives null.
export function formAddress(pasted = "") {
  const path =
    pasted.match(
      /(?:^|["'\s<])(?:https?:\/\/)?in\.formcargo\.com\/([a-f0-9]{32}|[\w-]+\/[\w-]+)\/?(?=["'\s>]|$)/i,
    )?.[1];
  return path ? `https://in.formcargo.com/${path.toLowerCase()}` : null;
}

export default {
  async fetch(request, env) {
    // Skip the browser's saved copy, which may still have the old address.
    const fresh = new Request(request);
    fresh.headers.delete("If-None-Match");
    fresh.headers.delete("If-Modified-Since");
    const page = await env.ASSETS.fetch(fresh);
    if (!page.headers.get("Content-Type")?.includes("text/html")) return page;

    const address = formAddress(env.FORMCARGO_FORM);
    const headers = new Headers(page.headers);
    headers.delete("ETag");
    return new HTMLRewriter()
      .on(`form[action="${PLACEHOLDER}"]`, {
        element(form) {
          if (address) form.setAttribute("action", address);
          else form.before(NOTICE, { html: true });
        },
      })
      .transform(new Response(page.body, { status: page.status, headers }));
  },
};
