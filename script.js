const form = document.getElementById("requestForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("formSuccess").hidden = false;
    form.hidden = true;
  });
}
