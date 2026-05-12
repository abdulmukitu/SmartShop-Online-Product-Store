document.addEventListener("DOMContentLoaded", function () {
  // ===== Toggle Mobile Menu =====
  const toggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");
  toggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });

  // ===== Featured Products Section =====
  const featuredContainer = document.getElementById("featuredProducts");

  if (featuredContainer) {
    // Fetch products from JSON file
    fetch("js/products.json")
      .then((response) => response.json())
      .then((products) => {
        // Select 3 random products
        const randomProducts = products
          .sort(() => 0.5 - Math.random())
          .slice(0, 3);

        // Create HTML for each product
        const html = randomProducts
          .map(
            (p) => `
        <div class="product">
          <img src="${p.image}" alt="${p.name}" />
          <h3>${p.name}</h3>
          <p>${p.price} USD</p>
          <a href="product.html?id=${p.id}" class="btn">View Details</a>
        </div>
      `
          )
          .join("");

        // Display products on the page
        featuredContainer.innerHTML = html;
      })
      .catch(() => {
        featuredContainer.innerHTML =
          "<p>An error occurred while loading the products.</p>";
      });
  }

  // ===== All Products Page =====
  const productsContainer = document.getElementById("productsContainer");

  if (productsContainer) {
    fetch("js/products.json")
      .then((response) => response.json())
      .then((products) => {
        const html = products
          .map(
            (p) => `
        <div class="product">
          <img src="${p.image}" alt="${p.name}" />
          <h3>${p.name}</h3>
          <p>${p.price} USD</p>
          <a href="product.html?id=${p.id}" class="btn">View Details</a>
        </div>
      `
          )
          .join("");

        productsContainer.innerHTML = html;
      })
      .catch(() => {
        productsContainer.innerHTML =
          "<p>An error occurred while loading the products.</p>";
      });
  }

  // ===== Product Details Page =====
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get("id"));

  const productContainer = document.getElementById("productContainer");

  if (productContainer) {
    fetch("js/products.json")
      .then((response) => response.json())
      .then((data) => {
        const product = data.find((p) => p.id === productId);

        if (product) {
          productContainer.innerHTML = `
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-details">
            <h2>${product.name}</h2>
            <p class="price">Price: ${product.price} USD</p>
            <p class="description">${product.description}</p>
            <button id="addToCartBtn" class="btn">Add to Cart</button>
          </div>
        `;

          // Add to Cart button action
          const addToCartBtn = document.getElementById("addToCartBtn");

          if (addToCartBtn) {
            addToCartBtn.addEventListener("click", function () {
              const productObj = {
                name: product.name,
                price: product.price,
                image: product.image,
              };

              let cart = JSON.parse(localStorage.getItem("cart")) || [];
              cart.push(productObj);
              localStorage.setItem("cart", JSON.stringify(cart));

              alert("Product added to cart!");
            });
          }
        } else {
          productContainer.innerHTML = `<p>Product ID ${productId} not found.</p>`;
        }
      })
      .catch(() => {
        productContainer.innerHTML =
          "<p>An error occurred while loading the data.</p>";
      });
  }

  // ===== Shopping Cart Page =====
  const cartItemsContainer = document.getElementById("cart-items");

  if (cartItemsContainer) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is currently empty.</p>";
    } else {
      let total = 0;

      cart.forEach((item, index) => {
        total += item.price;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>Price: ${item.price} USD</p>
        </div>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
        cartItemsContainer.appendChild(cartItem);
      });

      document.getElementById(
        "total-price"
      ).textContent = `Total: ${total} USD`;

      const removeButtons = document.querySelectorAll(".remove-btn");
      removeButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = e.target.getAttribute("data-index");
          cart.splice(index, 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          location.reload();
        });
      });
    }
  }

  // ===== Checkout Page =====
  const checkoutForm = document.getElementById("checkoutForm");

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const address = document.getElementById("address").value;
      const phone = document.getElementById("phone").value;
      const payment = document.getElementById("payment").value;

      if (!name || !address || !phone || !payment) {
        alert("Please complete all fields before confirming your order.");
        return;
      }

      localStorage.removeItem("cart");
      cartItemsContainer.innerHTML = "<p>Your cart is currently empty.</p>";
      document.getElementById("total-price").textContent = `Total: 0 USD`;

      const messageBox = document.getElementById("confirmation-message");
      messageBox.style.display = "block";

      messageBox.innerHTML = `
      <p>🎉 Thank you, <strong>${name}</strong>!</p>
      <p>Your order has been received successfully and will be delivered to: <strong>${address}</strong>.</p>
      <p>Payment Method: <strong>${
        payment === "cash" ? "Cash on Delivery" : "Credit/Debit Card"
      }</strong></p>
    `;

      checkoutForm.reset();
    });
  }
});
