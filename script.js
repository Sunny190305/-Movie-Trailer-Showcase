// ============================================
// SINGLE PAGE APPLICATION - LOGIN & MOVIE SHOWCASE
// ============================================
// This script handles user authentication and view switching
// Uses localStorage for session management (client-side only)

// ============================================
// PREDEFINED USER CREDENTIALS
// ============================================
const VALID_USER = {
    email: 'admin@gmail.com',
    password: 'admin123'
};

// ============================================
// VIEW MANAGEMENT
// ============================================
const loginView = document.getElementById('loginView');
const movieView = document.getElementById('movieView');

// Function to show login view
function showLoginView() {
    if (loginView && movieView) {
        loginView.style.display = 'block';
        movieView.style.display = 'none';
    }
}

// Function to show movie view
function showMovieView() {
    if (loginView && movieView) {
        loginView.style.display = 'none';
        movieView.style.display = 'block';
    }
}

// ============================================
// DOM ELEMENTS
// ============================================
// Wait for DOM to be fully loaded before accessing elements
document.addEventListener('DOMContentLoaded', function () {

    // Get form and input elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Get error message containers
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const generalError = document.getElementById('generalError');

    // ============================================
    // CHECK LOGIN STATUS ON PAGE LOAD
    // ============================================
    checkLoginStatus();

    // ============================================
    // FORM SUBMIT EVENT LISTENER
    // ============================================
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            // Prevent default form submission (prevents page refresh)
            event.preventDefault();

            // Clear any previous error messages
            clearErrors();

            // Get input values and trim whitespace
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            // Validate inputs
            if (validateInputs(email, password)) {
                // Check credentials
                if (authenticateUser(email, password)) {
                    // Login successful
                    handleSuccessfulLogin();
                } else {
                    // Login failed - show error message
                    showGeneralError('Invalid email or password. Please try again.');
                }
            }
        });
    }

    // ============================================
    // VALIDATION FUNCTION
    // ============================================
    function validateInputs(email, password) {
        let isValid = true;

        // Check if email is empty
        if (email === '') {
            showEmailError('Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            // Check if email format is valid
            showEmailError('Please enter a valid email address');
            isValid = false;
        }

        // Check if password is empty
        if (password === '') {
            showPasswordError('Password is required');
            isValid = false;
        }

        return isValid;
    }

    // ============================================
    // EMAIL FORMAT VALIDATION
    // ============================================
    function isValidEmail(email) {
        // Simple email regex pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

    // ============================================
    // AUTHENTICATION FUNCTION
    // ============================================
    function authenticateUser(email, password) {
        // Compare with predefined credentials
        return email === VALID_USER.email && password === VALID_USER.password;
    }

    // ============================================
    // SUCCESSFUL LOGIN HANDLER
    // ============================================
    function handleSuccessfulLogin() {
        // Store login state in localStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', VALID_USER.email);
        localStorage.setItem('loginTime', new Date().toISOString());

        // Clear form inputs
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';

        // Show movie view
        showMovieView();

        console.log('Login successful!');
    }

    // ============================================
    // ERROR DISPLAY FUNCTIONS
    // ============================================
    function showEmailError(message) {
        if (emailError) {
            emailError.textContent = message;
            emailError.style.display = 'block';
        }
        if (emailInput) {
            emailInput.classList.add('error');
        }
    }

    function showPasswordError(message) {
        if (passwordError) {
            passwordError.textContent = message;
            passwordError.style.display = 'block';
        }
        if (passwordInput) {
            passwordInput.classList.add('error');
        }
    }

    function showGeneralError(message) {
        if (generalError) {
            generalError.textContent = message;
            generalError.style.display = 'block';
        }
    }

    // ============================================
    // CLEAR ERROR MESSAGES
    // ============================================
    function clearErrors() {
        // Clear email error
        if (emailError) {
            emailError.textContent = '';
            emailError.style.display = 'none';
        }
        if (emailInput) {
            emailInput.classList.remove('error');
        }

        // Clear password error
        if (passwordError) {
            passwordError.textContent = '';
            passwordError.style.display = 'none';
        }
        if (passwordInput) {
            passwordInput.classList.remove('error');
        }

        // Clear general error
        if (generalError) {
            generalError.textContent = '';
            generalError.style.display = 'none';
        }
    }

    // ============================================
    // CHECK LOGIN STATUS
    // ============================================
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        // If user is logged in, show movie view
        if (isLoggedIn === 'true') {
            showMovieView();
        } else {
            // Otherwise show login view
            showLoginView();
        }
    }

    // ============================================
    // OPTIONAL: CLEAR ERRORS ON INPUT
    // ============================================
    // Clear error messages when user starts typing
    if (emailInput) {
        emailInput.addEventListener('input', function () {
            if (emailError) {
                emailError.style.display = 'none';
                emailInput.classList.remove('error');
            }
            if (generalError) {
                generalError.style.display = 'none';
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', function () {
            if (passwordError) {
                passwordError.style.display = 'none';
                passwordInput.classList.remove('error');
            }
            if (generalError) {
                generalError.style.display = 'none';
            }
        });
    }
});

// ============================================
// LOGOUT FUNCTION (Global - called from HTML button)
// ============================================
function logout() {
    // Clear all login data from localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('loginTime');

    // Show login view
    showLoginView();

    console.log('Logged out successfully');
}

// ============================================
// HOW IT WORKS
// ============================================
/*
SINGLE PAGE APPLICATION FLOW:

1. PAGE LOAD:
   - Checks localStorage for login status
   - If logged in → shows movie view
   - If not logged in → shows login view

2. LOGIN PROCESS:
   - User enters credentials
   - JavaScript validates inputs
   - If valid → stores in localStorage and switches to movie view
   - If invalid → shows error messages

3. LOGOUT PROCESS:
   - User clicks logout button
   - Clears localStorage
   - Switches back to login view

4. NO PAGE REFRESH NEEDED:
   - Everything happens on the same page
   - Views are toggled using CSS display property
   - Smooth user experience

TEST CREDENTIALS:
Email: admin@gmail.com
Password: admin123
*/
