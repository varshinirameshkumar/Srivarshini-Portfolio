// Variable to track Google Form submission
var submitted = false;

// 1. Google Form Success Message Logic
function showSuccess() {
    if (submitted) {
        const contactForm = document.getElementById('contactForm');
        const successMsg = document.getElementById('formSuccess');
        
        // Reset Form
        contactForm.reset();
        
        // Show Message
        successMsg.classList.remove('d-none');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            successMsg.classList.add('d-none');
            submitted = false; // Reset state for next message
        }, 5000);
    }
}

// 2. Theme Toggle Logic
const themeBtn = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

themeBtn.addEventListener('click', () => {
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    themeBtn.innerHTML = isDark ? '<i class="bi bi-moon-fill"></i>' : '<i class="bi bi-sun-fill"></i>';
    localStorage.setItem('portfolio-theme', newTheme);
});

// Check for saved theme preference
if (localStorage.getItem('portfolio-theme') === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
    themeBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';
}

// 3. Project Search Logic
const searchInput = document.getElementById('projectSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const projects = document.querySelectorAll('.project-item');
        projects.forEach(item => {
            const tech = item.getAttribute('data-tech').toLowerCase();
            item.style.display = tech.includes(term) ? 'block' : 'none';
        });
    });
}

// 4. Back to Top Arrow Logic
const bttBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        bttBtn.style.setProperty('display', 'flex', 'important');
    } else {
        bttBtn.style.setProperty('display', 'none', 'important');
    }
});

bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});