# Premium Connect directory

A static React/Vite directory. No database, backend, admin panel or authentication is used.

## Manage listings

Edit `src/data/communities.js`. Add, edit, or remove objects in the exported array. Use only genuine invitation links. Set `platform` to `telegram` or `whatsapp`, `type` to `channel` or `group`, and `published` to `false` to hide a listing. `order` controls position within its section. `category`, `keywords`, `memberCount` (real counts only), and `featured` are optional. Images can be HTTPS URLs or files in `public/`. Changes require rebuilding and deploying the static site.

The WhatsApp URL is the existing redirect URL, not a direct WhatsApp invite. The Telegram link is the previously used channel URL. Verify both destinations and ownership before publishing; the app cannot verify external invite validity.

## Development and deployment

Run `npm install`, `npm run dev`, `npm run lint`, and `npm run build`. Deploy the resulting `dist/` directory to any static host. Section links use `/#telegram` and `/#whatsapp`.

Age confirmation is stored in localStorage on the visitor's device. This is a self-declaration, not identity or age verification; it does not protect source code or URLs from direct access. The under-18 exit blocks the listings in the current page session. External images and invitation links are hosted by third parties and availability is outside the site's control.
