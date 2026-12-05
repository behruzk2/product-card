import { registrationModal } from "./Modal.js";
import { registrationForm, emailFooterForm } from "./Form.js";

const openModalButton = document.getElementById("open-modal");
let user;

emailFooterForm.form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(emailFooterForm.getFormData());
});

openModalButton.addEventListener("click", () => {
  registrationModal.openModal();
});

registrationForm.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = registrationForm.getFormData();
  if (formData.password !== formData.repeatPassword) {
    alert("Пароли не совпадают");
    return;
  }

  if (registrationForm.isValid() === false) {
    alert("не соблюдены ограничения HTML");
    registrationForm.form.reportValidity();
    return;
  }

  formData.createdOn = new Date();
  user = formData;

  console.log(formData);
  registrationForm.resetForm();
  registrationModal.closeModal();
});
