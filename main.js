// Scriptzin para o form
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contato-form");
  const status = document.getElementById("status");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // é bom prevenir

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const msg = document.getElementById("msg").value;

      if (nome && email && msg) {
        status.textContent = "Enviado com sucesso! Retorno em breve.";
        status.style.color = "white";
        form.reset();
      } else {
        status.textContent = "Peencha todos os campos.";
        status.style.color = "white";
      }
    });
  }
});
