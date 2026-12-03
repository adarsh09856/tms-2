import { module, test } from 'qunit';
import { initialize } from '@fleetbase/console/instance-initializers/setup-extensions';

module('Unit | Instance Initializer | setup-extensions', function () {
    test('it starts extension setup without blocking application initialization', function (assert) {
        const universe = { name: 'universe' };
        const pendingSetup = new Promise(() => {});
        const extensionManager = {
            calls: [],
            setupExtensions(appInstance, universeService) {
                this.calls.push([appInstance, universeService]);
                return pendingSetup;
            },
        };

        const appInstance = {
            lookup(name) {
                return name === 'service:universe' ? universe : extensionManager;
            },
        };

        const result = initialize(appInstance);

        assert.strictEqual(result, undefined, 'the initializer does not return the pending boot promise');
        assert.deepEqual(extensionManager.calls, [[appInstance, universe]], 'the app instance and universe are passed through');
    });
});
