    // Отримуємо збережене ім'я користувача
    const currentUser = sessionStorage.getItem("cyberUser");

    // Якщо користувач не входив через форму — повертаємо на сторінку входу
    // (Заміни "login.html" на точну назву твого першого файлу, якщо вона інша)
    if (!currentUser) {
      window.location.href = "login.html";
    } else {
      document.getElementById("displayUser").textContent = currentUser;
    }

    // Кнопка виходу очищає сесію і повертає назад
    document.getElementById("logoutBtn").addEventListener("click", () => {
      sessionStorage.removeItem("cyberUser");
      window.location.href = "login.html";
    });