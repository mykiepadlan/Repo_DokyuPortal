document.addEventListener("DOMContentLoaded", function () {
  // Password visibility toggle
  const passwordToggle = document.getElementById("passwordToggle");
  const passwordInput = document.getElementById("password");

  passwordToggle.addEventListener("click", function () {
    const type =
      passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Toggle icon
    const icon = passwordToggle.querySelector("i");
    if (type === "text") {
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });

  // Form submission handler (ready for PHP integration)
  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Basic validation
    if (!username || !password) {
      showMessage("Please fill in all fields", "error");
      return;
    }

    // PHP form submission logic
    // TEMPORARY MESSAY
    showMessage("WALA PANG PHP OKAY?", "info");

    // Example of how to prepare data for PHP:
    // const formData = new FormData();
    // formData.append('username', username);
    // formData.append('password', password);
    //
    // fetch('login_process.php', {
    //     method: 'POST',
    //     body: formData
    // })
    // .then(response => response.json())
    // .then(data => {
    //     // Handle response
    // });
  });

  // Forgot password handler
  const forgotPassword = document.getElementById("forgotPassword");
  forgotPassword.addEventListener("click", function (e) {
    e.preventDefault();
    // Ready for PHP integration
    showMessage("WALA PANG PHP OKAY?", "info");
  });

  // Sign up link handler
  const signUpLink = document.getElementById("signUpLink");
  signUpLink.addEventListener("click", function (e) {
    e.preventDefault();
    // Ready for PHP integration - redirect to signup page
    showMessage("WALA PANG PHP OKAY?", "info");
  });

  // Google login handler
  const googleBtn = document.querySelector(".google-btn");
  googleBtn.addEventListener("click", function (e) {
    e.preventDefault();
    // Ready for Google OAuth integration
    showMessage("WALA PANG GOOGLE INTEGRATION", "info");
  });

  // Input focus effects
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", function () {
      this.parentElement.classList.remove("focused");
    });
  });

  // Animated dots functionality
  const dots = document.querySelectorAll(".dot");
  let currentDot = 0;

  setInterval(() => {
    dots[currentDot].classList.remove("active");
    currentDot = (currentDot + 1) % dots.length;
    dots[currentDot].classList.add("active");
  }, 3000);

  // Utility function to show messages
  function showMessage(message, type = "info") {
    // Remove existing message
    const existingMessage = document.querySelector(".message");
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement("div");
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;

    // Style the message
    messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

    // Set background color based on type
    switch (type) {
      case "error":
        messageDiv.style.background = "#d40e18ff";
        break;
      case "success":
        messageDiv.style.background = "#22c55e";
        break;
      case "info":
      default:
        messageDiv.style.background = "#3b82f6";
        break;
    }

    // Add animation
    const style = document.createElement("style");
    style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
    document.head.appendChild(style);

    // Add to page
    document.body.appendChild(messageDiv);

    // Remove after 3 seconds
    setTimeout(() => {
      messageDiv.style.animation = "slideIn 0.3s ease reverse";
      setTimeout(() => {
        if (messageDiv.parentNode) {
          messageDiv.remove();
        }
      }, 300);
    }, 3000);
  }

  // Add smooth scrolling for mobile
  if (window.innerWidth <= 768) {
    document.body.style.overflow = "auto";
  }

  // Handle window resize
  window.addEventListener("resize", function () {
    if (window.innerWidth <= 768) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  });
});
