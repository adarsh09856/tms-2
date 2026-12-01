# Transport Diary signed-in panel redesign

Scope: every signed-in TMS company panel and Platform Admin page. The NShine walkthrough is the workflow/hierarchy reference; the supplied Transport Diary panel image is the product-specific visual reference. Preserve Fleetbase capabilities, APIs, permissions and tenant boundaries while making the existing workflows clear.

## Visual system

| Token | Use |
| --- | --- |
| `#FFFFFF` | cards, forms, navigation, tables |
| `#F6F8F6` | application canvas |
| `#1D2620` | headings and body text |
| `#68746B` | helper and secondary text |
| `#DDE5DE` | dividers and control borders |
| `#177D39` | primary action, current route marker and focused control |
| `#E7F4E9` | selected row and active navigation background |

Use green as a restrained brand/action color, not a full-screen fill. Status colors retain their meaning and labels. Do not use a blue or brown shell, dark panel mode, gradients, glass, clay effects, generic SaaS illustrations or invented metrics. Use the existing Transport Diary mark and wordmark.

## Shared application shell

- **Header:** brand at left; flexible search centered; one permission-gated Create booking action; then notifications, messages, company switch/context and profile. Keep the organization name readable and controls inside the viewport. No locale placeholder, duplicate create button or overlapping dropdowns.
- **Sidebar:** one persistent, independently scrolling column. Dashboard first, followed by static work-area labels and direct module links. No nested accordions, hidden submenus, duplicate side rails, “Workspace” label, sidebar Create booking button or collapse control. The mobile drawer lists the same links and has a visible close action.
- **Role visibility:** hide links the current role cannot use, but retain server-side authorization for every direct route and API. Do not replace permission logic with presentation-only rules.
- **Content:** page title and company context first; one primary action; filters and list view controls beside the content they affect. Preserve current route state when opening and closing a detail panel.

## Sidebar information architecture

The route inventory is the source of truth. Show every installed, role-available destination as a direct, one-level link under these headings; omit a heading only when the role has no accessible destination in it.

| Heading | Direct destinations |
| --- | --- |
| Home | Dashboard |
| Bookings & Dispatch | Orders, Orchestrator, Scheduler, Order configuration, Routes, FASTag & Tolls |
| People | Drivers, Customers, Contacts, Vendors, Employees when installed |
| Fleet | Places, Vehicles, Trailers, Fleets |
| Maintenance | Maintenance hub, Work orders, Schedules, Inspections, Parts and service history when installed |
| Tracking & Devices | Radar, Live tracking, Telematics, Devices, Sensors, Events, tracking settings when installed |
| Finance & Reporting | Finance overview, Invoices, Payments, Ledger/Accounts, Journals, Reports |
| Warehouse | Facilities, Products, Purchase/Receiving, Inventory, Stock movements, Audits |
| AI & Automation | AI Inbox, Autopilot, Data Import, Assistant, run history where installed |
| Integrations & API | Connected services, extensions, API credentials/docs where installed |
| Company Settings | Company profile, Team & Access, preferences, notification settings |
| Platform Administration | Companies, plans/entitlements, subscriptions, users, support, audit, integrations and monitoring; authorized platform roles only |

Labels must match the page title and visible action. Keep all groups in the same scroll area and all role-available destinations visible without expanding a parent.

## Page-by-page layout and behavior

| Page family | Required structure |
| --- | --- |
| Dashboard | Dispatch totals and today's actionable work first; compact booking table with customer, route, schedule, assignment and status; exceptions and live map below. Use real tenant data and no empty grid gaps. |
| Orders: table, board, map | Shared filters and counts across sibling views where supported. Table rows expose booking ID, customer, route, schedule, assigned resources and status. Keep map tools from covering header actions. |
| Booking create/edit | Clear sections for customer and booking, stops/route, goods/rate, schedule, assignment, delivery proof and notes. Show required state and validation inline; preserve input after failure; one reachable save/cancel footer. Map remains supporting context. |
| Booking detail | One operational record with activity, assignment, stops, driver updates, proof, documents and linked finance status. Put only permitted next actions beside the section they change. |
| Dispatch/Scheduler/Orchestrator | Readiness, missing assignments, conflicts and route/schedule controls before dispatch. Keep filters and time range visible; preserve list context when opening details. |
| People | Direct lists and consistent detail/edit patterns for drivers, customers, contacts and vendors. Show balances only when backed by ledger data; customers remain company-scoped. |
| Fleet/Maintenance | Availability, documents, service history, fuel and inspections on the relevant vehicle/driver record. Due/overdue states link to the record and action that resolves them. |
| Tracking/Devices | Map-first live view with search, status and time filters above the map; device health, last report and stale-data state are explicit. Keep map icons accessible and overlays within viewport. |
| Finance/Reporting | Invoices, payments, receivables, journals and reports have distinct direct destinations. Align amounts and statuses to Ledger; use INR for new transactions; show source currency for historical records. |
| Warehouse | Facilities, products, stock ledger, receiving, reservations, pick/pack/load, transfers, counts and audit are direct role-available pages. Show available/on-hand/reserved quantities and prevent invalid stock transitions. |
| AI/Integrations | Separate review queues from configuration. Clearly label provider/setup state, proposed changes, approval action, run history and recoverable failures. No false “connected” or completed states. |
| Platform Admin | Clear separation between platform-wide companies/plans/support/monitoring and company-scoped staff operations. Use explicit company identity on detail pages and audit sensitive changes. |

## Responsive and accessible behavior

- Desktop: stable single-column sidebar and readable working area; wide tables scroll inside their own container.
- Tablet/phone: header controls remain reachable, search expands on demand, sidebar becomes a labeled drawer, forms become one column, maps resize after panel changes, and action buttons do not clip beneath browser or device chrome.
- Keyboard: visible focus, logical tab order, Escape closes menus/drawers, Enter/Space activate controls, labels and accessible names for icon-only buttons, and no focus loss when a detail panel opens.
- All pages have distinct loading, no-record, filtered-empty, permission-denied, validation, network failure, stale-data and retry states.

## Acceptance for this redesign

1. Route inventory matches every module installed in the main Fleetbase root and each direct link matches its title/route.
2. Company and Platform Admin roles each see the correct menus; direct route and API attempts remain authorized; two fictional companies prove tenant isolation.
3. A booking is created, assigned, dispatched, updated by a driver, completed with proof, invoiced, partially paid and settled; page status and balances agree.
4. Representative fleet/maintenance, tracking/device and warehouse stock workflows pass with database-backed results.
5. Storefront is verified as its own customer app and release surface; do not place it in the TMS sidebar.
6. Desktop and phone review covers dashboard, orders, booking form/detail, finance, warehouse, Platform Admin and Storefront; inspect clipping, overlays, map sizing, keyboard, loading and failure states.
