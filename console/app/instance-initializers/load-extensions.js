import mapEngines from '@fleetbase/ember-core/utils/map-engines';

const EXTENSION_DISCOVERY_TIMEOUT_MS = 8000;
const BUNDLED_MANIFEST_TIMEOUT_MS = 3000;
const EXCLUDED_EXTENSIONS = new Set(['@fleetbase/customer-portal-engine']);

async function loadBundledExtensions() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), BUNDLED_MANIFEST_TIMEOUT_MS);

    try {
        const response = await fetch('/extensions.json', { cache: 'no-store', signal: controller.signal });
        if (!response.ok) {
            throw new Error('Bundled extensions manifest request failed with ' + response.status);
        }

        const extensions = await response.json();
        if (!Array.isArray(extensions)) {
            throw new Error('Bundled extensions manifest is not an array');
        }

        return extensions.filter((extension) => extension?.name && !EXCLUDED_EXTENSIONS.has(extension.name));
    } finally {
        clearTimeout(timeoutId);
    }
}

export async function initialize(appInstance) {
    const application = appInstance.application;
    const extensionManager = appInstance.lookup('service:universe/extension-manager');
    let timeoutId;

    try {
        const loaded = await Promise.race([
            extensionManager.loadExtensions(application).then(() => true),
            new Promise((resolve) => {
                timeoutId = setTimeout(() => resolve(false), EXTENSION_DISCOVERY_TIMEOUT_MS);
            }),
        ]);

        if (loaded) {
            return;
        }

        console.warn('[load-extensions] Registry discovery timed out; continuing with bundled modules.');
    } catch (error) {
        console.error('[load-extensions] Registry discovery failed; continuing with bundled modules.', error);
    } finally {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
    }

    try {
        const extensions = await loadBundledExtensions();
        application.extensions = extensions;
        application.engines = mapEngines(extensions);
    } catch (error) {
        console.error('[load-extensions] Bundled module discovery failed:', error);
        application.extensions = [];
        application.engines = {};
    }

    extensionManager.finishLoadingExtensions();
}

export default {
    name: 'load-extensions',
    initialize,
};
