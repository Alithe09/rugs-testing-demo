document.addEventListener('DOMContentLoaded', () => {

    const cartItemList = document.getElementById('cart-item-list');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');

    // Simulate initial cart state (in a real app this would come from localStorage or an API)
    // We'll hook into localStorage if the PDP set it.
    let cartData = JSON.parse(localStorage.getItem('cartData')) || [
        {
            title: "Earth-Toned Geometric Washable Rug",
            variant: "Size: 5' x 7' | Pad: Standard",
            price: 249.00,
            qty: 1,
            image: "rug1.png"
        }
    ];

    function renderCart() {
        if (!cartItemList) return;

        cartItemList.innerHTML = '';
        let subtotal = 0;

        if (cartData.length === 0) {
            cartItemList.innerHTML = '<p>Your cart is empty. <a href="index.html" style="text-decoration:underline; color:var(--clr-accent);">Continue Shopping</a></p>';
            if (summarySubtotal) summarySubtotal.innerText = '$0.00';
            if (summaryTotal) summaryTotal.innerText = '$0.00';
            return;
        }

        cartData.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;

            const cartItemHTML = `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-details">
                        <h3 class="cart-item-title">${item.title}</h3>
                        <p class="cart-item-variant">${item.variant || ''}</p>
                        <button class="cart-remove-btn" data-index="${index}"><i class="ph ph-trash"></i> Remove</button>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button type="button" class="qty-btn minus" data-index="${index}"><i class="ph ph-minus"></i></button>
                            <input type="number" value="${item.qty}" min="1" max="10" readonly>
                            <button type="button" class="qty-btn plus" data-index="${index}"><i class="ph ph-plus"></i></button>
                        </div>
                        <p class="cart-item-price">$${itemTotal.toFixed(2)}</p>
                    </div>
                </div>
            `;
            cartItemList.innerHTML += cartItemHTML;
        });

        if (summarySubtotal) summarySubtotal.innerText = `$${subtotal.toFixed(2)}`;
        if (summaryTotal) summaryTotal.innerText = `$${subtotal.toFixed(2)}`;

        attachEventListeners();
    }

    function attachEventListeners() {
        // Remove
        const removeBtns = document.querySelectorAll('.cart-remove-btn');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                cartData.splice(index, 1);
                localStorage.setItem('cartData', JSON.stringify(cartData));
                renderCart();
                updateCartIcon();
            });
        });

        // Plus
        const plusBtns = document.querySelectorAll('.qty-btn.plus');
        plusBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                if (cartData[index].qty < 10) {
                    cartData[index].qty++;
                    localStorage.setItem('cartData', JSON.stringify(cartData));
                    renderCart();
                    updateCartIcon();
                }
            });
        });

        // Minus
        const minusBtns = document.querySelectorAll('.qty-btn.minus');
        minusBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                if (cartData[index].qty > 1) {
                    cartData[index].qty--;
                    localStorage.setItem('cartData', JSON.stringify(cartData));
                    renderCart();
                    updateCartIcon();
                }
            });
        });
    }

    function updateCartIcon() {
        const cartCountSpan = document.querySelector('.cart-count');
        if (cartCountSpan) {
            let totalItems = cartData.reduce((sum, item) => sum + item.qty, 0);
            cartCountSpan.innerText = totalItems;
        }
    }

    // Initial Render
    renderCart();
    updateCartIcon();
});
