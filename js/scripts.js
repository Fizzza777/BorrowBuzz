// Basic form validation and feedback
document.addEventListener('DOMContentLoaded', () => {
    // Login Form
    const loginForm = document.querySelector('form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = loginForm.querySelector('input[type="text"]').value;
            const password = loginForm.querySelector('input[type="password"]').value;
            if (username && password) {
                alert(`Login successful for ${username}! (Demo Mode)`);
                loginForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Signup Form
    const signupForm = document.querySelector('form');
    if (signupForm && signupForm.querySelector('input[placeholder="Confirm Password"]')) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = signupForm.querySelector('input[placeholder="Username"]').value;
            const email = signupForm.querySelector('input[type="email"]').value;
            const password = signupForm.querySelectorAll('input[type="password"]')[0].value;
            const confirmPassword = signupForm.querySelectorAll('input[type="password"]')[1].value;
            if (!username || !email || !password || !confirmPassword) {
                alert('Please fill in all fields.');
            } else if (password !== confirmPassword) {
                alert('Passwords do not match.');
            } else {
                alert(`Signup successful for ${username}! (Demo Mode)`);
                signupForm.reset();
            }
        });
    }

    // Admin Login Form
    const adminLoginForm = document.querySelector('#admin-login-form');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = adminLoginForm.querySelector('input[type="text"]').value;
            const password = adminLoginForm.querySelector('input[type="password"]').value;
            if (username && password) {
                alert(`Admin login successful for ${username}! (Demo Mode)`);
                adminLoginForm.reset();
                window.location.href = 'admin-panel.html'; // Redirect to admin panel
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Admin Panel Interactivity
    const adminPanel = document.querySelector('.admin-container');
    if (adminPanel) {
        // User Management
        const userTable = adminPanel.querySelector('table:nth-of-type(1) tbody');
        if (userTable) {
            userTable.addEventListener('click', (e) => {
                if (e.target.classList.contains('action-btn')) {
                    const row = e.target.closest('tr');
                    if (e.target.textContent === 'Suspend') {
                        row.remove();
                        alert('User suspended!');
                    } else if (e.target.textContent === 'Approve') {
                        row.cells[3].textContent = 'Active';
                        alert('User approved!');
                    }
                }
            });
        }

        // Book Management
        const bookTable = adminPanel.querySelector('table:nth-of-type(2) tbody');
        const addBookForm = adminPanel.querySelector('#add-book');
        if (bookTable && addBookForm) {
            // Add Book Form
            addBookForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const title = addBookForm.querySelector('input[placeholder="Book Title"]').value;
                const author = addBookForm.querySelector('input[placeholder="Author"]').value;
                const quantity = addBookForm.querySelector('input[placeholder="Quantity"]').value;
                if (title && author && quantity) {
                    const newRow = bookTable.insertRow();
                    newRow.innerHTML = `
                        <td>${title}</td>
                        <td>${author}</td>
                        <td>${quantity}</td>
                        <td><button class="action-btn">Edit</button> <button class="action-btn">Remove</button></td>
                    `;
                    alert(`Book "${title}" added!`);
                    addBookForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });

            // Book Table Actions
            bookTable.addEventListener('click', (e) => {
                if (e.target.classList.contains('action-btn')) {
                    const row = e.target.closest('tr');
                    if (e.target.textContent === 'Remove') {
                        row.remove();
                        alert('Book removed!');
                    }
                    // Edit functionality can be added later if desired
                }
            });
        }

        // Requests Management
        const requestTable = adminPanel.querySelector('table:nth-of-type(3) tbody');
        if (requestTable) {
            requestTable.addEventListener('click', (e) => {
                if (e.target.classList.contains('action-btn')) {
                    const row = e.target.closest('tr');
                    if (e.target.textContent === 'Approve') {
                        row.remove();
                        alert('Request approved!');
                    } else if (e.target.textContent === 'Deny') {
                        row.remove();
                        alert('Request denied!');
                    }
                }
            });
        }
    }

    // Dashboard Logout
    const logoutBtn = document.querySelector('#logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Logged out successfully! (Demo Mode)');
            window.location.href = 'login.html';
        });
    }

    // Sidebar Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            // Ensure menu toggle remains visible
            menuToggle.style.display = 'block'; // Explicitly keep it visible
        });
    }

    // Search Functionality (Demo)
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = document.getElementById('search-input').value;
            const filter = document.getElementById('subject-filter').value;
            alert(`Searching for "${query}" in ${filter || 'all subjects'} (Demo Mode)`);
        });
    }

    // Add Review (Demo)
    const addReviewForm = document.getElementById('add-review');
    if (addReviewForm) {
        addReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Review submitted! (Demo Mode)');
            addReviewForm.reset();
        });
    }
});