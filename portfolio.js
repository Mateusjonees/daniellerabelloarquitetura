document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.portfolio-filters .button');
    const galleryItems = document.querySelectorAll('.portfolio-gallery-item');

    // Function to filter items
    const filterItems = (filter) => {
        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === 'all' || filter === category) {
                item.classList.add('show');
            } else {
                item.classList.remove('show');
            }
        });
    };

    // Add click event listeners to buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Get filter value and apply it
            const filterValue = button.getAttribute('data-filter');
            filterItems(filterValue);
        });
    });

    // Initial filter based on URL hash
    const initialFilter = window.location.hash.substring(1);
    const validFilters = ['residencial', 'comercial', 'interiores'];
    
    if (initialFilter && validFilters.includes(initialFilter)) {
        // Find the button corresponding to the hash and click it
        const activeButton = document.querySelector(`.portfolio-filters .button[data-filter="${initialFilter}"]`);
        if (activeButton) {
            activeButton.click();
        }
    } else {
        // Default to 'all' if no valid hash is present
        filterItems('all');
    }
});