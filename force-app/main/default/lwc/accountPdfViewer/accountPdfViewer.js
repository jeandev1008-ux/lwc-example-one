import { LightningElement } from 'lwc';

export default class AccountPdfViewer extends LightningElement {
    startDate;
    endDate;
    pdfUrl;
    errorMessage;

    handleChange(event) {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;

        this[fieldName] = fieldValue;
    }

    handleViewPdf() {
        this.errorMessage = '';
        this.pdfUrl = '';

        if (!this.startDate || !this.endDate) {
            this.errorMessage = 'Debes ingresar fecha inicio y fecha fin.';
            return;
        }

        if (this.startDate > this.endDate) {
            this.errorMessage = 'La fecha inicio no puede ser mayor que la fecha fin.';
            return;
        }

        this.pdfUrl = `/apex/RenderPdf?startDate=${this.startDate}&endDate=${this.endDate}`;
    }

    handleOpenPdf() {
        this.errorMessage = '';

        if (!this.startDate || !this.endDate) {
            this.errorMessage = 'Debes ingresar fecha inicio y fecha fin.';
            return;
        }

        if (this.startDate > this.endDate) {
            this.errorMessage = 'La fecha inicio no puede ser mayor que la fecha fin.';
            return;
        }

        const pdfUrl = `/apex/RenderPdf?startDate=${this.startDate}&endDate=${this.endDate}`;

        window.open(pdfUrl, '_blank');
    }
}