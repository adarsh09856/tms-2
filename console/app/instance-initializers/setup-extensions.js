/**
 * Setup extensions by loading and executing their extension.js files
 * Runs after extensions are loaded from API
 */
export function initialize(appInstance) {
    const universe = appInstance.lookup('service:universe');
    const extensionManager = appInstance.lookup('service:universe/extension-manager');

    // Engine setup is allowed to finish in the background. A slow or broken optional
    // extension must not prevent Ember from rendering the app shell or login route.
    Promise.resolve(extensionManager.setupExtensions(appInstance, universe)).catch((error) => {
        console.error('[setup-extensions] Extension setup failed:', error);
    });
}

export default {
    name: 'setup-extensions',
    after: ['load-extensions', 'initialize-registries', 'initialize-widgets'],
    initialize,
};
