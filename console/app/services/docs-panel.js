import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

const REPORTS_GUIDE = 'fleet-ops/analytics/reports/overview';

export default class DocsPanelService extends Service {
    @tracked topic = null;

    get isOpen() {
        return this.topic !== null;
    }

    get title() {
        return this.topic === 'reports' ? 'Reports guide' : 'Transport Diary Help';
    }

    @action open(url, options = {}) {
        this.topic = url === REPORTS_GUIDE || options.source === 'fleet-ops-empty-reports' ? 'reports' : 'home';
    }

    @action openReports() {
        this.open(REPORTS_GUIDE);
    }

    @action close() {
        this.topic = null;
    }
}
