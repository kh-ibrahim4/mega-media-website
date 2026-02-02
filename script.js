document.addEventListener("DOMContentLoaded", function () {
    // Scroll to Top Button
    const scrollBtn = document.getElementById("scrollTopBtn");
    
    if (scrollBtn) {
        window.addEventListener("scroll", function () {
            if (document.documentElement.scrollTop > 200) {
                scrollBtn.style.display = "block";
            } else {
                scrollBtn.style.display = "none";
            }
        });

        scrollBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all required fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            if (successMessage) {
                successMessage.classList.add("show");
                setTimeout(function() {
                    successMessage.classList.remove("show");
                }, 5000);
            }

            contactForm.reset();
            console.log("Contact form submitted:", { name, email, message });
        });
    }

    // Login Form
    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();
            const rememberMe = document.getElementById("rememberMe").checked;

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showMessage(loginMessage, "Please enter a valid email address.", "error");
                return;
            }

            if (password.length < 6) {
                showMessage(loginMessage, "Password must be at least 6 characters.", "error");
                return;
            }

            const users = JSON.parse(localStorage.getItem("users")) || [];
            const user = users.find(function(u) {
                return u.email === email && u.password === password;
            });

            if (user) {
                localStorage.setItem("currentUser", JSON.stringify({
                    name: user.name,
                    email: user.email
                }));

                if (rememberMe) {
                    localStorage.setItem("rememberMe", "true");
                }

                showMessage(loginMessage, "Login successful! Redirecting...", "success");
                
                setTimeout(function() {
                    window.location.href = "index.html";
                }, 1500);
            } else {
                showMessage(loginMessage, "Invalid email or password.", "error");
            }
        });
    }

    // Register Form
    const registerForm = document.getElementById("registerForm");
    const registerMessage = document.getElementById("registerMessage");

    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const phone = document.getElementById("registerPhone").value.trim();
            const password = document.getElementById("registerPassword").value.trim();
            const confirmPassword = document.getElementById("registerConfirmPassword").value.trim();
            const agreeTerms = document.getElementById("agreeTerms").checked;

            if (name.length < 3) {
                showMessage(registerMessage, "Name must be at least 3 characters.", "error");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showMessage(registerMessage, "Please enter a valid email address.", "error");
                return;
            }

            if (password.length < 8) {
                showMessage(registerMessage, "Password must be at least 8 characters.", "error");
                return;
            }

            if (password !== confirmPassword) {
                showMessage(registerMessage, "Passwords do not match.", "error");
                return;
            }

            if (!agreeTerms) {
                showMessage(registerMessage, "You must agree to the Terms & Conditions.", "error");
                return;
            }

            const users = JSON.parse(localStorage.getItem("users")) || [];
            const emailExists = users.find(function(u) {
                return u.email === email;
            });

            if (emailExists) {
                showMessage(registerMessage, "Email already registered. Please login.", "error");
                return;
            }

            const newUser = {
                name: name,
                email: email,
                phone: phone,
                password: password,
                registeredAt: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            showMessage(registerMessage, "Registration successful! Redirecting to login...", "success");

            setTimeout(function() {
                window.location.href = "login.html";
            }, 2000);
        });
    }

    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
        updateNavbarForLoggedInUser(currentUser);
    }

    // Social Login Buttons
    const socialButtons = document.querySelectorAll(".social-btn");
    socialButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const provider = this.classList.contains("google-btn") ? "Google" : "Facebook";
            alert(provider + " login is coming soon!");
        });
    });

    // Smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function(link) {
        link.addEventListener("click", function(e) {
            const href = this.getAttribute("href");
            if (href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });
});

// Show message function
function showMessage(element, message, type) {
    if (element) {
        element.textContent = message;
        element.className = "auth-message " + type;
        setTimeout(function() {
            element.className = "auth-message";
        }, 5000);
    }
}

// Update navbar for logged in user
function updateNavbarForLoggedInUser(user) {
    const navbar = document.querySelector(".navbar nav");
    if (navbar) {
        if (!document.querySelector(".user-menu")) {
            const loginLink = navbar.querySelector('a[href="login.html"]');
            if (loginLink) {
                loginLink.remove();
            }

            const userMenu = document.createElement("div");
            userMenu.className = "user-menu";
            userMenu.innerHTML = '<span class="user-name">Welcome, ' + user.name + '</span><button onclick="logout()" class="logout-btn">Logout</button>';
            navbar.appendChild(userMenu);
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("rememberMe");
    window.location.href = "index.html";
}