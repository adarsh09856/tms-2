const companyTools = [
    {
        title: null,
        items: [
            { label: 'Dashboard', route: 'console.home', icon: 'house' },
            { label: 'Live Tracking', route: 'console.fleet-ops.connectivity.tracking', icon: 'location-crosshairs' },
            { label: 'Orders', route: 'console.fleet-ops.operations.orders', icon: 'boxes-stacked', permission: 'fleet-ops list order' },
            { label: 'Drivers', route: 'console.fleet-ops.management.drivers', icon: 'id-card', permission: 'fleet-ops list driver' },
            { label: 'Customers & contacts', route: 'console.fleet-ops.management.contacts', icon: 'address-card', permission: 'fleet-ops list contact' },
        ],
    },
    {
        title: 'Bookings & dispatch',
        icon: 'truck-fast',
        items: [
            { label: 'Radar', route: 'console.fleet-ops.management.index', icon: 'satellite-dish', permission: 'fleet-ops list driver' },
            { label: 'Orchestrator', route: 'console.fleet-ops.operations.orchestrator', icon: 'diagram-project', permission: 'fleet-ops list order' },
            { label: 'Scheduler', route: 'console.fleet-ops.operations.scheduler', icon: 'calendar-days', permission: 'fleet-ops list order' },
            { label: 'Order configuration', route: 'console.fleet-ops.operations.order-config', icon: 'sliders', permission: 'fleet-ops list order-config' },
            { label: 'Routes', route: 'console.fleet-ops.operations.routes', icon: 'route', permission: 'fleet-ops list order' },
            { label: 'Service rates', route: 'console.fleet-ops.operations.service-rates', icon: 'tags', permission: 'fleet-ops list service-rate' },
            { label: 'Reports', route: 'console.fleet-ops.analytics.reports', icon: 'chart-bar', permission: 'iam list report' },
        ],
    },
    {
        title: 'People',
        icon: 'users',
        items: [{ label: 'Vendors', route: 'console.fleet-ops.management.vendors', icon: 'building', permission: 'fleet-ops list vendor' }],
    },
    {
        title: 'Fleet',
        icon: 'truck',
        items: [
            { label: 'Places', route: 'console.fleet-ops.management.places', icon: 'location-dot', permission: 'fleet-ops list place' },
            { label: 'Issues', route: 'console.fleet-ops.management.issues', icon: 'triangle-exclamation', permission: 'fleet-ops list issue' },
            { label: 'Vehicles', route: 'console.fleet-ops.management.vehicles', icon: 'truck', permission: 'fleet-ops list vehicle' },
            { label: 'Trailers', route: 'console.fleet-ops.management.trailers', icon: 'trailer', permission: 'fleet-ops list trailer' },
            { label: 'Fleets', route: 'console.fleet-ops.management.fleets', icon: 'layer-group', permission: 'fleet-ops list fleet' },
        ],
    },
    {
        title: 'Maintenance',
        icon: 'wrench',
        items: [
            { label: 'Maintenance overview', route: 'console.fleet-ops.maintenance.index', icon: 'wrench', permission: 'fleet-ops list work-order' },
            { label: 'Work orders', route: 'console.fleet-ops.maintenance.work-orders', icon: 'clipboard-list', permission: 'fleet-ops list work-order' },
            { label: 'Maintenance history', route: 'console.fleet-ops.maintenance.maintenances', icon: 'clock-rotate-left', permission: 'fleet-ops list maintenance' },
            { label: 'Schedules', route: 'console.fleet-ops.maintenance.schedules', icon: 'calendar-check', permission: 'fleet-ops list maintenance-schedule' },
            { label: 'Inspection forms', route: 'console.fleet-ops.maintenance.inspection-forms', icon: 'list-check', permission: 'fleet-ops list inspection-form' },
            { label: 'Inspection results', route: 'console.fleet-ops.maintenance.inspection-submissions', icon: 'clipboard-check', permission: 'fleet-ops list inspection-submission' },
            { label: 'Equipment', route: 'console.fleet-ops.maintenance.equipment', icon: 'screwdriver-wrench', permission: 'fleet-ops list equipment' },
            { label: 'Parts', route: 'console.fleet-ops.maintenance.parts', icon: 'gears', permission: 'fleet-ops list part' },
        ],
    },
    {
        title: 'Tracking & devices',
        icon: 'satellite-dish',
        items: [
            { label: 'Telematics', route: 'console.fleet-ops.connectivity.telematics', icon: 'satellite-dish', permission: 'fleet-ops list telematic' },
            { label: 'Sensors', route: 'console.fleet-ops.connectivity.sensors', icon: 'wave-square', permission: 'fleet-ops list sensor' },
            { label: 'Events', route: 'console.fleet-ops.connectivity.events', icon: 'bolt', permission: 'fleet-ops list device-event' },
            { label: 'Devices', route: 'console.fleet-ops.connectivity.devices', icon: 'microchip', permission: 'fleet-ops list device' },
            { label: 'Fuel providers', route: 'console.fleet-ops.connectivity.fuel-providers', icon: 'gas-pump', permission: 'fleet-ops list fuel-provider-connection' },
            { label: 'Fuel reports', route: 'console.fleet-ops.management.fuel-reports', icon: 'file-lines', permission: 'fleet-ops list fuel-report' },
            { label: 'Fuel transactions', route: 'console.fleet-ops.management.fuel-transactions', icon: 'receipt', permission: 'fleet-ops list fuel-provider-transaction' },
        ],
    },
    {
        title: 'Finance',
        icon: 'wallet',
        items: [
            { label: 'Invoices', route: 'console.ledger.billing.invoices', icon: 'file-invoice-dollar' },
            { label: 'Wallets', route: 'console.ledger.payments.wallets', icon: 'wallet' },
            { label: 'Transactions', route: 'console.ledger.payments.transactions', icon: 'money-bill-transfer' },
            { label: 'Payment gateways', route: 'console.ledger.payments.gateways', icon: 'credit-card' },
            { label: 'Chart of accounts', route: 'console.ledger.accounting.accounts', icon: 'sitemap' },
            { label: 'Journal entries', route: 'console.ledger.accounting.journal', icon: 'book' },
            { label: 'General ledger', route: 'console.ledger.accounting.general-ledger', icon: 'book-open' },
            { label: 'Invoice templates', route: 'console.ledger.billing.invoice-templates', icon: 'file-lines' },
            { label: 'Income statement', route: 'console.ledger.reports.income-statement', icon: 'chart-line' },
            { label: 'Balance sheet', route: 'console.ledger.reports.balance-sheet', icon: 'scale-balanced' },
            { label: 'Trial balance', route: 'console.ledger.reports.trial-balance', icon: 'table' },
            { label: 'Cash flow', route: 'console.ledger.reports.cash-flow', icon: 'coins' },
            { label: 'Receivables aging', route: 'console.ledger.reports.ar-aging', icon: 'clock' },
            { label: 'Wallet summary', route: 'console.ledger.reports.wallet-summary', icon: 'wallet' },
        ],
    },
    {
        title: 'Team & access',
        icon: 'user-shield',
        items: [
            { label: 'Users', route: 'console.iam.users', icon: 'user', permission: 'iam list user' },
            { label: 'Groups', route: 'console.iam.groups', icon: 'people-group', permission: 'iam list group' },
            { label: 'Roles', route: 'console.iam.roles', icon: 'user-tag', permission: 'iam list role' },
            { label: 'Policies', route: 'console.iam.policies', icon: 'file-shield', permission: 'iam list policy' },
        ],
    },
    {
        title: 'Workspace settings',
        icon: 'gear',
        items: [
            { label: 'Profile', route: 'console.account.index', icon: 'user' },
            { label: 'Organizations', route: 'console.account.organizations', icon: 'building' },
            { label: 'Organization settings', route: 'console.settings.index', icon: 'cog' },
            { label: 'Public tracking settings', route: 'console.fleet-ops.settings.tracking-page', icon: 'location-crosshairs', permission: 'fleet-ops view tracking-page-settings' },
            { label: 'Authentication', route: 'console.settings.auth', icon: 'key' },
            { label: 'Notifications', route: 'console.settings.notifications', icon: 'bell' },
        ],
    },
];

export const companySearchSections = companyTools;

const linksByRoute = new Map(companyTools.flatMap(({ items }) => items.map((item) => [item.route, item])));

export default [
    {
        title: null,
        routes: [
            'console.home',
            'console.fleet-ops.connectivity.tracking',
            'console.fleet-ops.operations.orders',
            'console.fleet-ops.management.drivers',
            'console.fleet-ops.management.contacts',
        ],
    },
    {
        title: 'Dispatch',
        routes: ['console.fleet-ops.management.index', 'console.fleet-ops.operations.orchestrator', 'console.fleet-ops.operations.scheduler', 'console.fleet-ops.operations.routes'],
    },
    {
        title: 'Fleet',
        routes: ['console.fleet-ops.management.vehicles', 'console.fleet-ops.management.places', 'console.fleet-ops.maintenance.index'],
    },
    {
        title: 'Finance',
        routes: ['console.ledger.billing.invoices', 'console.ledger.payments.transactions', 'console.ledger.accounting.general-ledger', 'console.fleet-ops.analytics.reports'],
    },
    {
        title: 'Company',
        routes: ['console.fleet-ops.management.vendors', 'console.iam.users', 'console.settings.index'],
    },
].map(({ title, routes }) => ({ title, items: routes.map((route) => linksByRoute.get(route)) }));
