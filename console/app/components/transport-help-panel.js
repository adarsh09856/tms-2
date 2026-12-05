import Component from '@glimmer/component';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';

export default class TransportHelpPanelComponent extends Component {
    @service docsPanel;

    @action show(dialog) {
        dialog.showModal();
    }
}
