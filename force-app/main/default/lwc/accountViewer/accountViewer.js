import { LightningElement, api, wire } from 'lwc';


export default class AccountViewer extends LightningElement {
    @api recordId;

    accountNameFromChild;

    handleNotifyFromChild(event) {
        this.accountNameFromChild = event.detail.accountName;

        console.log('Nombre recibido desde el hijo:', this.accountNameFromChild);
    }

    handleNotifyFromChildShowDetail(event){
        const isShowDetails = event.detail.showDetails;

        if (!isShowDetails) {
            this.accountNameFromChild = false;
        }
    }
}