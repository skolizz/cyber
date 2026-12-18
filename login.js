    const form = document.getElementById("loginForm");
    const password = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");
    const message = document.getElementById("message");

    toggle.addEventListener("click", () => {
      if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Сховати";
      } else {
        password.type = "password";
        toggle.textContent = "Показати";
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const username = document.getElementById("username").value.trim();
      const pass = password.value;

      if (!username || !pass) {
        message.style.color = "#ff7777";
        message.textContent = "Заповніть усі поля.";
        return;
      }

      sessionStorage.setItem("cyberUser", username);
      window.location.href = "index.html";
    });

    document.getElementById("forgot").addEventListener("click", (event) => {
      event.preventDefault();

      message.style.color = "#ffcc66";
      message.textContent =
        "Зверніться до адміністратора для відновлення доступу.";
    });