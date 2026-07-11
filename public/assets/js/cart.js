(function () {
  'use strict';

  var CART_KEY = 'brochure-cart';
  var LEGACY_CART_KEY = 'koullis-cart';
  var MAX_QTY = 99;
  var FREE_SHIPPING_THRESHOLD = 50;

  function getCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      if (!raw && localStorage.getItem(LEGACY_CART_KEY)) {
        raw = localStorage.getItem(LEGACY_CART_KEY);
        localStorage.setItem(CART_KEY, raw);
        localStorage.removeItem(LEGACY_CART_KEY);
      }
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent('cart:updated', { detail: items }));
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + item.quantity; }, 0);
  }

  function getSubtotal() {
    return getCart().reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);
  }

  function addItem(product) {
    if (!product || !product.id) return false;
    if (product.inStock === false || product.inStock === 'false') return false;

    var items = getCart();
    var existing = items.find(function (item) { return item.id === product.id; });

    if (existing) {
      existing.quantity = Math.min(existing.quantity + 1, MAX_QTY);
    } else {
      items.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: parseFloat(product.price),
        quantity: 1,
        inStock: true
      });
    }

    saveCart(items);
    return true;
  }

  function removeItem(id) {
    var items = getCart().filter(function (item) { return item.id !== id; });
    saveCart(items);
  }

  function updateQuantity(id, quantity) {
    var qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty <= 0) {
      removeItem(id);
      return;
    }

    var items = getCart().map(function (item) {
      if (item.id === id) {
        return Object.assign({}, item, { quantity: Math.min(qty, MAX_QTY) });
      }
      return item;
    });

    saveCart(items);
  }

  function clearCart() {
    saveCart([]);
  }

  function formatPrice(amount) {
    return '\u20AC' + amount.toFixed(2);
  }

  function showToast(message) {
    var toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className = 'cart-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('visible');
    }, 2800);
  }

  function updateCartBadge() {
    var badges = document.querySelectorAll('#cart-count');
    var count = getCartCount();
    badges.forEach(function (badge) {
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.classList.toggle('hidden', count === 0);
    });
  }

  function parseProductFromButton(btn) {
    return {
      id: btn.dataset.id,
      slug: btn.dataset.slug,
      name: btn.dataset.name,
      price: btn.dataset.price,
      inStock: btn.dataset.inStock !== 'false'
    };
  }

  function renderCartPage() {
    var container = document.getElementById('cart-items');
    var emptyState = document.getElementById('cart-empty');
    var summary = document.getElementById('cart-summary');
    if (!container) return;

    var items = getCart();
    container.innerHTML = '';

    if (items.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      if (summary) summary.classList.add('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    if (summary) summary.classList.remove('hidden');

    items.forEach(function (item) {
      var row = document.createElement('article');
      row.className = 'glass-card rounded-2xl p-5 sm:p-6';
      row.dataset.cartItem = item.id;
      row.innerHTML =
        '<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">' +
          '<div class="flex-1">' +
            '<a href="products/' + item.slug + '.html" class="font-heading text-lg font-semibold text-foreground transition-colors duration-300 hover:text-gold cursor-pointer">' + escapeHtml(item.name) + '</a>' +
            '<p class="mt-1 text-sm text-foreground/50">' + formatPrice(item.price) + ' each</p>' +
          '</div>' +
          '<div class="flex items-center gap-4">' +
            '<div class="flex items-center rounded-lg glass overflow-hidden" role="group" aria-label="Quantity for ' + escapeHtml(item.name) + '">' +
              '<button type="button" class="cart-qty-dec cursor-pointer px-3 py-2 text-foreground/70 transition-colors duration-300 hover:bg-white/10 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" data-id="' + item.id + '" aria-label="Decrease quantity">&minus;</button>' +
              '<span class="min-w-[2.5rem] px-2 py-2 text-center text-sm font-semibold text-foreground" aria-live="polite">' + item.quantity + '</span>' +
              '<button type="button" class="cart-qty-inc cursor-pointer px-3 py-2 text-foreground/70 transition-colors duration-300 hover:bg-white/10 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" data-id="' + item.id + '" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<p class="min-w-[5rem] text-right font-semibold text-gold">' + formatPrice(item.price * item.quantity) + '</p>' +
            '<button type="button" class="cart-remove cursor-pointer rounded-lg p-2 text-foreground/40 transition-colors duration-300 hover:bg-white/10 hover:text-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" data-id="' + item.id + '" aria-label="Remove ' + escapeHtml(item.name) + '">' +
              '<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>';
      container.appendChild(row);
    });

    var subtotal = getSubtotal();
    var subtotalEl = document.getElementById('cart-subtotal');
    var shippingEl = document.getElementById('cart-shipping-msg');
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);

    if (shippingEl) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingEl.textContent = 'You qualify for free delivery!';
        shippingEl.className = 'mt-2 text-sm text-accent';
      } else {
        var remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        shippingEl.textContent = 'Add ' + formatPrice(remaining) + ' more for free delivery (orders over \u20AC50).';
        shippingEl.className = 'mt-2 text-sm text-foreground/50';
      }
    }
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function handleAddToCart(btn) {
    var product = parseProductFromButton(btn);
    if (!addItem(product)) {
      showToast('This item is out of stock');
      return;
    }
    showToast('Added to cart: ' + product.name);
    updateCartBadge();
  }

  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('[data-add-to-cart]');
    if (addBtn && !addBtn.disabled) {
      handleAddToCart(addBtn);
      return;
    }

    var incBtn = e.target.closest('.cart-qty-inc');
    if (incBtn) {
      var incId = incBtn.dataset.id;
      var incItem = getCart().find(function (i) { return i.id === incId; });
      if (incItem) updateQuantity(incId, incItem.quantity + 1);
      renderCartPage();
      updateCartBadge();
      return;
    }

    var decBtn = e.target.closest('.cart-qty-dec');
    if (decBtn) {
      var decId = decBtn.dataset.id;
      var decItem = getCart().find(function (i) { return i.id === decId; });
      if (decItem) updateQuantity(decId, decItem.quantity - 1);
      renderCartPage();
      updateCartBadge();
      return;
    }

    var removeBtn = e.target.closest('.cart-remove');
    if (removeBtn) {
      removeItem(removeBtn.dataset.id);
      renderCartPage();
      updateCartBadge();
      showToast('Item removed from cart');
      return;
    }

    var clearBtn = e.target.closest('#cart-clear');
    if (clearBtn) {
      clearCart();
      renderCartPage();
      updateCartBadge();
      showToast('Cart cleared');
    }
  });

  document.addEventListener('cart:updated', function () {
    updateCartBadge();
    renderCartPage();
  });

  document.addEventListener('DOMContentLoaded', function () {
    updateCartBadge();
    renderCartPage();
  });

  window.BrochureCart = {
    getCart: getCart,
    addItem: addItem,
    removeItem: removeItem,
    updateQuantity: updateQuantity,
    getSubtotal: getSubtotal,
    getCartCount: getCartCount,
    clearCart: clearCart
  };
})();
