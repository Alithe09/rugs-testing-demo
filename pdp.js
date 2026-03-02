document.addEventListener('DOMContentLoaded', () => {

    // Simple Quantity Selector Logic
    const qtyInput = document.getElementById('pdp-qty');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const minusBtn = document.querySelector('.qty-btn.minus');
    const basePrice = 249.00;
    const priceDisplay = document.getElementById('pdp-btn-price');

    // We will simulate state here
    let currentQty = 1;
    let isCushioned = false;

    function updatePrice() {
        let padCost = isCushioned ? 30 : 0;
        let total = (basePrice + padCost) * currentQty;
        if (priceDisplay) {
            priceDisplay.innerText = `$${total.toFixed(2)}`;
        }
    }

    if (qtyInput && plusBtn && minusBtn) {
        plusBtn.addEventListener('click', () => {
            currentQty = parseInt(qtyInput.value) || 1;
            if (currentQty < 10) {
                currentQty++;
                qtyInput.value = currentQty;
                updatePrice();
            }
        });

        minusBtn.addEventListener('click', () => {
            currentQty = parseInt(qtyInput.value) || 1;
            if (currentQty > 1) {
                currentQty--;
                qtyInput.value = currentQty;
                updatePrice();
            }
        });

        qtyInput.addEventListener('change', () => {
            let val = parseInt(qtyInput.value);
            if (isNaN(val) || val < 1) val = 1;
            if (val > 10) val = 10;
            qtyInput.value = val;
            currentQty = val;
            updatePrice();
        });
    }

    // Pad Selection Logic
    const padRadios = document.querySelectorAll('.pad-radio');
    padRadios.forEach(label => {
        label.addEventListener('click', () => {
            padRadios.forEach(l => l.classList.remove('active'));
            label.classList.add('active');

            const input = label.querySelector('input');
            input.checked = true;

            isCushioned = input.value === 'cushioned';
            updatePrice();
        });
    });

    // Image Gallery Logic
    const pdpMainImg = document.getElementById('pdp-main-img');
    const pdpThumbnails = document.querySelectorAll('.pdp-thumbnails img');

    pdpThumbnails.forEach(thumb => {
        thumb.addEventListener('click', function () {
            pdpThumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            if (pdpMainImg) {
                pdpMainImg.setAttribute('src', this.getAttribute('src'));
            }
        });
    });

    // Accordion Logic
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', (e) => {
            e.preventDefault();
            // Toggle active class
            acc.classList.toggle('active');
        });
    });

    // Handle "Add to Cart" directly going to cart page
    // No action needed as form submit does this natively, 
    // but we may want to intercept to save state to localStorage in reality.
    const cartForm = document.getElementById('add-to-cart-form');
    if (cartForm) {
        cartForm.addEventListener('submit', (e) => {
            // we could save items to localStorage here for persistence
            // between pages, but to keep demo simple we'll just let 
            // the GET navigation happen to cart.html
        });
    }

    // Wire up the button that wasn't type="submit"
    const addCartBtn = document.getElementById('pdp-add-to-cart');
    if (addCartBtn && cartForm) {
        addCartBtn.addEventListener('click', () => {
            // Save state to simple localStorage
            const item = {
                title: 'Earth-Toned Geometric Washable Rug',
                price: (basePrice + (isCushioned ? 30 : 0)).toFixed(2),
                qty: currentQty,
                image: 'rug1.png'
            };
            localStorage.setItem('cartData', JSON.stringify([item]));

            window.location.href = 'cart.html';
        });
    }

});
