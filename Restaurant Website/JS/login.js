document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const forgotPassword = document.getElementById('forgotPassword');
    const signUp = document.getElementById('signUp');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        // Here you would typically send the login data to your server
        console.log('Login attempt:', { email, password });
        alert('Login functionality not implemented in this demo.');
    });

    forgotPassword.addEventListener('click', (e) => {
        e.preventDefault();
        // Implement forgot password functionality
        alert('Forgot password functionality not implemented in this demo.');
    });
});
