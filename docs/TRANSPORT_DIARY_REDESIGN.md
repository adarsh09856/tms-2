# Transport Diary fresh-start redesign and release runbook

Current owner split: the other Codex chat is implementing the UI; this plan records the product scope and the release gates. The main checkout is `E:\ai\aagent\tms\Kodewaves-TMS`. Do all source work in this one folder.

## Product boundaries

| Surface | What it is | Release treatment |
| --- | --- | --- |
| TMS company console | Staff panel for bookings, dispatch, people, fleet, maintenance, tracking, finance, warehouse, AI and settings | Primary visual redesign. One persistent, direct-link sidebar. |
| Platform Admin | Private platform-wide companies, plans, support, integrations and operations | Same shell and visual system; separate role access and audit. |
| Storefront app | Separate Fleetbase customer shopping/booking app for mobile and web | Include upstream source and license. Brand and test its customer journeys separately from the admin panel. |
| Public product/auth pages | Transport Diary product information, sign-in and onboarding | Keep factual product language and legal/source access; don't expose developer/source links in the signed-in shell. |
| Driver app | Driver execution client | Preserve existing integration and scope; review separately from the admin panel. |

## Page-by-page work sequence

1. **Foundation:** inventory root and submodule routes, installed engines, current ability checks, page actions and release wiring. Restore exact upstream gitlink pins. Keep `LICENSE.md` and notices. Resolve the new repository privacy gate before publishing.
2. **Shell/navigation:** brand, centered search, one create action, organization/profile controls; all allowed modules visible under static headings in a single sidebar. Fix overlap, mobile drawer, keyboard/focus and independent scrolling before downstream page styling.
3. **Dashboard and booking:** today's dispatch summary, orders table/board/map, booking create/edit/detail, route/stops, assignment, scheduler, orchestration and manifest. Keep customer, schedule and company context visible.
4. **People, fleet and field work:** drivers, customers, contacts, vendors, places, vehicles, trailers, fleets, maintenance, fuel, documents, telematics, devices, radar, events and delivery proof.
5. **Finance and warehouse:** quotes/rate snapshots, invoices, receipts/payments, accounting/reports, INR presentation for new transactions, warehouse facilities/products/stock/receiving/reservations/pick/pack/load/transfer/count/audit.
6. **Admin, AI, integrations and settings:** plans/entitlements, company lifecycle, access controls, support, audit/monitoring, configured integrations and AI approval/recovery states. Enforce access at UI and API.
7. **Storefront customer app:** customer sign-in/profile, catalog and search, cart, checkout/provider handoff, order lifecycle, support/chat and tracking. Keep this app's routes and build separate from the TMS sidebar and console build.
8. **Public/auth and legal:** Transport Diary identity and accurate India/Karnataka product information; clear sign-in/workspace route; retain required upstream license/source notices in the legal surface.

## Visual and content rules

- Use the NShine walkthrough for page hierarchy and operational handoffs, and the user's Transport Diary reference image for the brand treatment: white panels, quiet light-gray canvas, dark text, restrained green primary actions, pale-green selected states and neutral dividers.
- No blue or brown shell, dark mode, gradients, glass, Claymorphism, template-like decorative cards, fake metrics, copied NShine claims or fabricated testimonials.
- India market: INR for new financial records. Use Karnataka/Bengaluru only for fictional demo data and the default map camera; preserve each company's configured location.
- Preserve upstream and third-party licenses. Product branding remains Transport Diary; remove Kodewaves/source links from the panel while keeping required legal notices reachable.

## One grouped acceptance pass

- **Navigation/UI:** every installed role-available route is a direct sidebar link; no hidden child menus; top bar and panels fit desktop/tablet/phone; no clipped controls, wrong scroll owner, hidden order toolbar or overlapping popovers.
- **Operations:** company user books → dispatches → assigns → driver reports progress/exception → uploads proof → closes delivery; search, links and history remain consistent.
- **Money:** linked invoice, partial and final payment, balances and reports reconcile to stored ledger entries; new amounts display INR without relabeling historical currency.
- **Fleet/warehouse:** maintenance reminders and history resolve to records; inventory reservation/fulfillment/transfer/count invariants hold under permitted roles.
- **Admin/security:** platform actions are unavailable to company roles; direct URLs/API calls reject unauthorized access; two fictional tenants remain isolated; sensitive changes are audited.
- **Storefront:** account, browse/search, cart, checkout, payment-provider response, updates and tracking work with an explicitly configured provider; no simulated success.
- **Quality:** one complete build/lint/test/browser review after all edits, then one consolidated failure-fix pass. Capture actual desktop and phone screens, inspect loading/empty/error/denied states and console/network failures.

## Repository and live-server cutover

1. Main root tracks the full `fleetbase/fleetbase` repository and all pinned modules; `storefront-app` is an additional source submodule. Keep the root and app license notices. Never stage only `README.md`.
2. The target `adarsh09856/tms-2` is currently an empty **public** repository. Make it private before pushing this private project. Commit the complete verified root plus submodule pointers and set `main` to track `origin/main`.
3. The VPS currently has 8 production TMS containers, 7 review containers, 12 other Kodewaves service containers and a BuildKit builder. Its named volumes include TMS MySQL/Redis and other Postgres/Redis/MinIO/model data. No server state has been changed.
4. Before removing anything, snapshot the TMS database and uploads, save the current release/compose config and confirm health/restore. Deploy the new code through the existing TMS stack; restart only its affected services and verify health, migrations, login, booking, finance, warehouse and Storefront routing.
5. Do not delete unrelated applications, databases, file storage or review containers until their owners/data dependency are known. A complete VPS wipe requires an explicit scope because it would take down the other services and erase persistent data. Do not create extra Docker stacks.
6. Verify the live host against the pushed commit, capture desktop/phone pages and run core role-based workflows. Keep a tested rollback to the prior compose/image tags and database backup.

## Current status

- Full Fleetbase root is checked out at `16efab7`; Storefront app source has been added at pinned commit `e64cd4c`.
- Prior plan/specs were restored into `docs/` and updated to the new scope.
- `tms-2` is public and empty; no source push has occurred.
- No VPS containers, files or persistent volumes have been stopped, removed or changed.
- UI redesign implementation and grouped acceptance remain open; do not describe the platform as complete or live until those gates pass.
