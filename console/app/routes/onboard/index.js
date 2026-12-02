import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default class OnboardIndexRoute extends Route {
    @service store;
    @service oauth;
    @service fetch;
    @service router;
    @service('onboarding-orchestrator') orchestrator;

    queryParams = {
        step: { refreshModel: false },
        session: { refreshModel: false },
        code: { refreshModel: false },
    };

    async beforeModel() {
        try {
            const { should_onboard } = await this.fetch.get('onboard/should-onboard', {}, { rawError: true });
            if (should_onboard !== true) {
                return this.router.replaceWith('auth.login');
            }
        } catch {
            return this.router.replaceWith('auth.login');
        }

        // Resume from previous session if data exists in localStorage
        this.orchestrator.start(null, { resume: true });

        // For the "Continue with ..." buttons on the sign-up form. Not awaited: a failure
        // leaves the list empty and the form is exactly what it was before OAuth.
        this.oauth.loadProviders();
    }

    model() {
        return this.store.findRecord('brand', 1);
    }
}
