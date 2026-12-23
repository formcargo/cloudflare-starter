# Contact form for Cloudflare

A static site with a contact form, for Cloudflare Workers or Pages. The form sends to [FormCargo](https://formcargo.com), which blocks spam and saves each submission in an inbox. Submissions go straight there from the browser, so there is no form handler or database to run.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/formcargo/cloudflare-starter)

**[See it live](https://formcargo-starter.pages.dev)**

## Make it yours

1. [Create a free form](https://formcargo.com/login) and copy its address from the Setup tab.
2. Press **Deploy to Cloudflare**, choose your Git account and paste the address in `FORMCARGO_FORM`.
3. Open your new site and send the form once. The message shows up in Your Inbox in FormCargo.

Connecting GitHub for the first time takes you to a different Cloudflare page. Come back here and press the button again to carry on.

Cloudflare copies this repository to your GitHub or GitLab account, and every push publishes. The copy is public unless you tick **Create private Git repository**.

**Pasted the wrong address?** The page says so above the form. Set `FORMCARGO_FORM` again in the Worker’s **Settings**, under **Variables and Secrets**, then reload.

### Run it locally

You need Node.js 22.19 or newer and [pnpm](https://pnpm.io/installation). Copy `.dev.vars.example` to `.dev.vars` and paste your form’s address in it, then:

```sh
pnpm install
pnpm dev
```

### On Cloudflare Pages

The button makes a Worker, which is what Cloudflare suggests for new sites. For Pages, paste your address in `public/index.html` first, then pick one:

- **Drag and drop:** upload the `public` folder in Cloudflare.
- **From Git:** press **Use this template**, then import your repository in Pages. Leave the build command empty and set the output directory to `public`.
- **Command line:** `npx wrangler pages deploy public`

## Good to know

- **The address isn't a secret.** It can only receive submissions, never read them. `src/index.js` only writes it into the page.
- **The script is optional.** It keeps visitors on your page. Without it, the spam check runs on a short "Sending…" page.
- **Only your site can send.** In the form’s Security tab, turn on Allowed websites and add your site’s address, and your own domain if you connect one. For Pages previews, turn on All subdomains beside `your-project.pages.dev`. For Worker previews, turn it on beside `your-account.workers.dev`.
- **More fields?** Add any input with a `name`. It shows up in Your Inbox under that name.

MIT licensed.
