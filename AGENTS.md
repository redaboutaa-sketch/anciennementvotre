<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep request validation in `src/lib/dossiers.ts` shared by the form and server, so both enforce the same business rules.
- Public submissions use a validated FormData server function; only the server can insert dossiers or upload private photos.
- Authorize team access through protected `user_roles` and RLS, never client state or editable profile metadata.
- Use a unique submission key and deterministic photo paths for retry-safe submissions; status changes are recorded by a database trigger.
- Keep contact and legal owner settings in deployment documentation until the business confirms them.
- Installable home-screen app uses a manifest only; add no offline service worker unless requested, to keep previews and updates reliable.
- Keep object-family content and shared image references in `src/lib/catalogue.ts`, so home, service explorers and search use the same catalogue.
- Keep the four existing service URLs and their request forms; the video-style landing content wraps the forms without changing submission rules.
- Keep object search text and family filters in the `/objets-recherches` URL search params.
- Keep the key-and-lock opening interaction in `src/components/key-choice.tsx`; it is presentation-only and must not change request submission rules.
