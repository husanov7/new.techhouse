// Get category from page filename
function getCurrentCategory() {
    const path = window.location.pathname;
    if (path.includes('oshxona')) return 'oshxona';
    if (path.includes('tozalash')) return 'tozalash';
    if (path.includes('isitish-sovutish')) return 'isitish-sovutish';
    if (path.includes('shaxsiy-parvarish')) return 'shaxsiy-parvarish';
    if (path.includes('smart-home')) return 'smart-home';
    return 'all';
}

let categoryProductsFiltered = [];

document.addEventListener('DOMContentLoaded', function() {
    const category = getCurrentCategory();
    categoryProductsFiltered = filterByCategory(category);
    loadProducts(categoryProductsFiltered, 'categoryProducts');
    
    const count = document.getElementById('productCount');
    if (count) {
        count.textContent = `${categoryProductsFiltered.length} ta mahsulot topildi`;
    }
});

function sortCategoryProducts(sortBy) {
    const sorted = sortProducts(categoryProductsFiltered, sortBy);
    loadProducts(sorted, 'categoryProducts');
}