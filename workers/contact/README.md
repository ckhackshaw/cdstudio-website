# Contact form Worker

The Start a Project form posts to this Cloudflare Worker, which emails the
enquiry with Resend. The website stays static and holds no secrets.

## Set up

1. In Resend, verify the domain you will send from and create an API key with
   sending access only.
2. In `wrangler.jsonc`, check `ALLOWED_ORIGINS` matches the live site.
3. From this folder, with Wrangler 4.36 or later:

   ```bash
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put ENQUIRY_TO     # where enquiries arrive
   npx wrangler secret put ENQUIRY_FROM   # an address on the verified domain
   ```

4. In Vercel, set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the Worker's address, for
   Preview and Production, then redeploy.
5. Send a test enquiry from the site, and reply to it to check the reply goes
   to the person who wrote in.

The email addresses are secrets on purpose. They stay out of the code so they
cannot be collected for spam.

## Test on your computer

Put the three secrets in `workers/contact/.dev.vars` (git ignores it), run
`npx wrangler dev`, and set `NEXT_PUBLIC_CONTACT_ENDPOINT=http://localhost:8787`
in `.env.local`.

## Spam protection

- Only the sites in `ALLOWED_ORIGINS` are accepted.
- Each visitor can send five enquiries a minute.
- A hidden field catches simple bots.
- Every answer is checked again here, with the same rules as the page.

If spam still gets through, add Cloudflare Turnstile.

## Undo

Remove `NEXT_PUBLIC_CONTACT_ENDPOINT` in Vercel and redeploy, then run
`npx wrangler delete`. The form will show its "that didn't send" message.
