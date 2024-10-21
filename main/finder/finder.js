const SCROLL_THRESHOLD = 50;
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav'); // Select the nav element
    const tabs = document.querySelectorAll('.tabs a');

    if (window.scrollY > SCROLL_THRESHOLD) {  // Adjust scroll threshold as needed
        header.classList.add('header-scrolled');
        nav.classList.add('tabs-scrolled'); // Add class to nav
        tabs.forEach(tab => tab.classList.add('tabs-scrolled')); // Optional: add class to tabs
    } else {
        header.classList.remove('header-scrolled');
        nav.classList.remove('tabs-scrolled'); // Remove class from nav
        tabs.forEach(tab => tab.classList.remove('tabs-scrolled')); // Optional: remove class from tabs
    }
});
