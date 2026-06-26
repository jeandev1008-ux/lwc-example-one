import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

import ACCOUNT_NAME from '@salesforce/schema/Account.Name';
import ACCOUNT_INDUSTRY from '@salesforce/schema/Account.Industry';
import ACCOUNT_PHONE from '@salesforce/schema/Account.Phone';

const FIELDS = [
    ACCOUNT_NAME,
    ACCOUNT_INDUSTRY,
    ACCOUNT_PHONE
];

export default class AccountChild extends LightningElement {
    @api recordId;

    showDetails = true;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    account;

    get name() {
        return getFieldValue(this.account.data, ACCOUNT_NAME);
    }

    get industry() {
        return getFieldValue(this.account.data, ACCOUNT_INDUSTRY);
    }

    get phone() {
        return getFieldValue(this.account.data, ACCOUNT_PHONE);
    }

    get buttonLabel() {
        return this.showDetails ? 'Ocultar detalles' : 'Mostrar detalles';
    }

    handleToggleDetails() {
        this.showDetails = !this.showDetails;
        const notifyShowDetail = new CustomEvent('showdetail', {
            detail : {
               showDetails: this.showDetails
            }
        })
        this.dispatchEvent(notifyShowDetail)
    }

    handleNotify() {
        const notifyEvent = new CustomEvent('notify', {
            detail: {
                accountName: this.name
            }
        });

        this.dispatchEvent(notifyEvent)
    }

}