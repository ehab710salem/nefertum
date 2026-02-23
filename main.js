// Add to Cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const productCard = button.closest('.product-card');
        const name = productCard.querySelector('h3').innerText;
        const price = productCard.querySelector('p').innerText;
        const image = productCard.querySelector('img').src;

        const product = { name, price, image };
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));

        alert(`${name} has been added to your cart!`);
    });
});
