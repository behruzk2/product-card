class Modal {
  constructor(id) {
    this.id = id;
    this.modal = document.getElementById(this.id);
    this.clickCloseModal();
  }

  openModal() {
    this.modal.classList.add("modal-showed");
  }

  closeModal() {
    this.modal.classList.remove("modal-showed");
  }

  isOpen() {
    return this.modal.classList.contains("modal-showed");
  }

  clickCloseModal() {
    const closeModalButton = this.modal.querySelector("#close-modal-button");
    closeModalButton.addEventListener("click", () => {
      this.closeModal();
    });
  }
}

export const registrationModal = new Modal("modal");
