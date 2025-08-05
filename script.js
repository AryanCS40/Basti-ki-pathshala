// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
}));

// Close mobile menu when clicking outside
// (Optional: Uncomment if you want to close menu when clicking outside)
// document.addEventListener('click', (e) => {
//     if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
//         hamburger.classList.remove('active');
//         navMenu.classList.remove('active');
//         document.body.style.overflow = 'auto';
//     }
// });
