// admin.js
// IMPORTANT: This is a client-side only demonstration.
// For a real-world application, authentication and password management MUST be handled securely on a server-side backend.
// Data stored here will not persist across browser sessions or for multiple users.

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('admin-login-form');
    const emailInput = document.getElementById('admin-email');
    const passwordInput = document.getElementById('admin-password');
    const loginMessage = document.getElementById('login-message');
    const adminPanel = document.getElementById('admin-panel');
    const changePasswordForm = document.getElementById('change-password-form');
    const currentPasswordInput = document.getElementById('current-password');
    const newPasswordInput = document.getElementById('new-password');
    const confirmNewPasswordInput = document.getElementById('confirm-new-password');
    const passwordChangeMessage = document.getElementById('password-change-message');
    const logoutButton = document.getElementById('logout-button');

    // Hardcoded "user" for demonstration. In a real app, this would come from a database.
    let adminUser = {
        email: 'danirabello.arq@gmail.com',
        password: 'admin123'
    };

    // Very basic client-side session check (not secure for production)
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

    function showLogin() {
        if (loginForm) loginForm.style.display = 'flex';
        if (adminPanel) adminPanel.style.display = 'none';
        if (loginMessage) loginMessage.textContent = '';
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
        localStorage.removeItem('adminLoggedIn');
    }

    function showAdminPanel() {
        if (loginForm) loginForm.style.display = 'none';
        if (adminPanel) adminPanel.style.display = 'block';
        if (passwordChangeMessage) passwordChangeMessage.textContent = '';
        if (currentPasswordInput) currentPasswordInput.value = '';
        if (newPasswordInput) newPasswordInput.value = '';
        if (confirmNewPasswordInput) confirmNewPasswordInput.value = '';
        localStorage.setItem('adminLoggedIn', 'true');
    }

    // Initial state based on "session"
    if (isLoggedIn) {
        showAdminPanel();
    } else {
        showLogin();
    }

    // Login Form Submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (email === adminUser.email && password === adminUser.password) {
                if (loginMessage) {
                    loginMessage.textContent = 'Login bem-sucedido!';
                    loginMessage.style.color = 'green';
                }
                setTimeout(showAdminPanel, 1000);
            } else {
                if (loginMessage) {
                    loginMessage.textContent = 'Email ou senha incorretos.';
                    loginMessage.style.color = 'red';
                }
            }
        });
    }

    // Change Password Form Submission
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentPassword = currentPasswordInput.value.trim();
            const newPassword = newPasswordInput.value.trim();
            const confirmNewPassword = confirmNewPasswordInput.value.trim();

            if (currentPassword !== adminUser.password) {
                if (passwordChangeMessage) {
                    passwordChangeMessage.textContent = 'Senha atual incorreta.';
                    passwordChangeMessage.style.color = 'red';
                }
                return;
            }

            if (newPassword.length < 6) { // Basic validation
                if (passwordChangeMessage) {
                    passwordChangeMessage.textContent = 'A nova senha deve ter pelo menos 6 caracteres.';
                    passwordChangeMessage.style.color = 'red';
                }
                return;
            }

            if (newPassword !== confirmNewPassword) {
                if (passwordChangeMessage) {
                    passwordChangeMessage.textContent = 'A nova senha e a confirmação não coincidem.';
                    passwordChangeMessage.style.color = 'red';
                }
                return;
            }

            // Simulate password change (this change is NOT persistent)
            adminUser.password = newPassword;
            if (passwordChangeMessage) {
                passwordChangeMessage.textContent = 'Senha alterada com sucesso! (Esta mudança não é persistente)';
                passwordChangeMessage.style.color = 'green';
            }

            // Clear password fields
            if (currentPasswordInput) currentPasswordInput.value = '';
            if (newPasswordInput) newPasswordInput.value = '';
            if (confirmNewPasswordInput) confirmNewPasswordInput.value = '';
        });
    }

    // Logout Button
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            showLogin();
        });
    }

    // Hamburger menu functionality (copied from inline script)
    const hamburgerButton = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.navigation');
    const navLinks = document.querySelectorAll('.navigation ul li a'); // Select all nav links

    if (hamburgerButton && navMenu) {
        hamburgerButton.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburgerButton.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburgerButton.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                }
            });
        });
    }
});