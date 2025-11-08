// Run only after DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");

  // Prevent duplicate listener
  if (!form.dataset.listenerAdded) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get user input
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!name || !email || !password) {
        alert("Please fill all fields.");
        return;
      }

      const user = { name, email, password };

      // Get existing users from local storage
      let users = JSON.parse(localStorage.getItem("users")) || [];

      // Add new user
      users.push(user);

      // Save updated array back
      localStorage.setItem("users", JSON.stringify(users));

      // Simulate AJAX POST (optional)
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "https://example.com/api/register", true);
      xhr.setRequestHeader("Content-Type", "application/json");

      xhr.onload = function () {
        console.log("Data sent to server (simulated)");
      };

      xhr.send(JSON.stringify(user));

      alert("User registered successfully!");
      form.reset();
    });

    // Mark listener added
    form.dataset.listenerAdded = "true";
  }
});
