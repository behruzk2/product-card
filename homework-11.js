import { registrationModal } from "./Modal.js";
import { registrationForm } from "./Form.js";

const emailInput = document.getElementById("footer-email");
const emailForm = document.querySelector(".footer__form");
const modalForm = document.getElementById("modal__form");
const openModalButton = document.getElementById("open-modal");
let user;

emailForm.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log({ email: emailInput.value });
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
