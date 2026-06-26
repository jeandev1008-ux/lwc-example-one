import { LightningElement } from 'lwc';
import createAccount from '@salesforce/apex/AccountController.createAccount';

export default class CreateAccountForm extends LightningElement {
    name = '';
    phone = '';
    website = '';
    industry = '';

    successMessage = '';
    errorMessage = '';

    industryOptions = [
        { label: 'Agricultura', value: 'Agriculture' },
        { label: 'Banca', value: 'Banking' },
        { label: 'Construcción', value: 'Construction' },
        { label: 'Educación', value: 'Education' },
        { label: 'Tecnología', value: 'Technology' },
        { label: 'Otro', value: 'Other' }
    ];

    handleChange(event) {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;

        this[fieldName] = fieldValue;
    }

    handleCreateAccount() {
        this.successMessage = '';
        this.errorMessage = '';

        if (!this.name) {
            this.errorMessage = 'El nombre de la cuenta es obligatorio.';
            return;
        }

        createAccount({
            name: this.name,
            phone: this.phone,
            website: this.website,
            industry: this.industry
        })
            .then((accountId) => {
                this.successMessage = 'Cuenta creada correctamente. Id: ' + accountId;
                this.errorMessage = '';

                this.clearForm();
            })
            .catch((error) => {
                this.successMessage = '';
                this.errorMessage = this.getErrorMessage(error);
            });
    }

    clearForm() {
        this.name = '';
        this.phone = '';
        this.website = '';
        this.industry = '';
    }

    getErrorMessage(error) {
        if (error && error.body && error.body.message) {
            return error.body.message;
        }

        return 'Ocurrió un error al crear la cuenta.';
    }
}