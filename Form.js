class Form {
  constructor(id) {
    this.id = id;
    this.form = document.getElementById(this.id);
  }
  getFormData() {
    const formData = Object.fromEntries(new FormData(this.form));
    return formData;
  }
  isValid() {
    return this.form.checkValidity();
  }
  resetForm() {
    this.form.reset();
  }
}

export const registrationForm = new Form("modal__form");
export const emailFooterForm = new Form("footer__form");
