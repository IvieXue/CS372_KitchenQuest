document.addEventListener('DOMContentLoaded', () => {
    const searchSection = document.querySelector('.search-section'); // Layout search section

    if (window.location.pathname === '/finder') {
        // Hide the layout search section
        if (searchSection) {
            searchSection.style.display = 'none';
        }
    }
});