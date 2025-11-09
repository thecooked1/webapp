document.addEventListener('DOMContentLoaded', () => {
    
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const cartCounter = document.getElementById('cart-counter');
    const productGrid = document.querySelector('.product-grid');

    let cartCount = 0;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');

            const category = button.dataset.category;
            filterProducts(category, searchInput.value.toLowerCase());
        });
    });

    searchInput.addEventListener('input', () => {
        const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
        filterProducts(activeCategory, searchInput.value.toLowerCase());
    });

    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart-btn')) {
            cartCount++;
            cartCounter.textContent = cartCount;
        }
    });

    function filterProducts(category, searchTerm) {
        productCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const cardTitle = card.querySelector('h3').textContent.toLowerCase();

            const categoryMatch = (category === 'all' || cardCategory === category);
            const searchMatch = cardTitle.includes(searchTerm);
            
            if (categoryMatch && searchMatch) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    }
});