document
  .querySelector(".login-form__button.new-form__button.form-field-hint")
  .addEventListener("click", function (e) {
    e.preventDefault();
    if (this.disabled) return;
    this.disabled = true;
    document
      .querySelectorAll(
        ".login-form__input.login-form__input--code-digit.center-text-dark"
      )
      .forEach(function (input) {
        input.style.borderColor = "#ff4d4f";
      });
    this.style.backgroundColor = "rgba(0, 0, 0, 0.04)";
    this.style.color = "rgba(0, 0, 0, 0.25)";
    this.style.borderColor = "rgba(0, 0, 0, 0.25)";
    const p = document.createElement("p");
    p.textContent = "Invalid code";
    p.style.color = "#ff4d4f";
    this.parentNode.insertBefore(p, this);
  });
