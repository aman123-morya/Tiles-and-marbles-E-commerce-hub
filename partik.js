// Slideshow for hero background
const hero = document.querySelector(".hero");
const heroImages = [
  "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQPspc2EbPWFlRynhvtn19h5-NaC0t4iiND3FR2N8izFfMLkX4Bd-Gq3JrrldyjSWZvk3KSKVD0Lyajy3PdZ90UaWMsSKxyMn3oQvfBqEY",
  "https://5.imimg.com/data5/SELLER/Default/2022/7/ZV/QO/PX/2496702/italian-tiles-for-floors-500x500.jpeg",
  "https://thumbs.dreamstime.com/b/stunning-two-story-entry-foyer-marble-mosaic-tiled-floor-lots-space-boasts-tile-front-door-framed-arch-window-85103002.jpg",
  "https://www.shutterstock.com/image-illustration/beige-bedroom-interior-cozy-bed-600nw-2403851189.jpg"
];
let currentSlide = 0;
function updateHeroBackground() {
  hero.style.backgroundImage = "url('" + heroImages[currentSlide] + "')";
  currentSlide = (currentSlide + 1) % heroImages.length;
}
updateHeroBackground();
setInterval(updateHeroBackground, 3000);

// Scroll to products
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Product list
const products = [
  {
    name: "Wall Tile - Glossy Finish",
    price: "₹30/sq.ft",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUfXni5nQlSMEvojYpjHCbnroLDkAuk0UAhA&s"
  },
  {
    name: "Floor Tile - Anti-Slip",
    price: "₹38/sq.ft",
    image: "https://5.imimg.com/data5/JO/YR/LI/SELLER-88561390/ceramic-anti-skid-parking-floor-tiles.jpg"
  },
  {
    name: "Vitrified Tile - High Strength",
    price: "₹700/sq.ft",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN9QEU_PDgQss3EYjK2otxx23AR4c-_Ub3rQ&s"
  },
  {
    name: "Ceramic Tile - Rustic Look",
    price: "₹40/sq.ft",
    image: "https://suncoretiles.com/wp-content/uploads/2024/01/MATRIX-ARMY-GREEN-min.jpg"
  },
  {
    name: "Double Charge Tile",
    price: "₹40/sq.ft",
    image: "https://5.imimg.com/data5/SELLER/Default/2020/10/FJ/RP/LX/7713730/double-charged-vitrified-tiles-500x500.jpg"
  },
  {
    name: "GVT Tile - Marble Look",
    price: "₹900/sq.ft",
    image: "https://images.orientbell.com/media/catalog/product/p/g/pgvt_statuario_marble_living_room_60x120_cm_2_.jpg"
  }
];

// Load product cards
window.onload = function() {
  const container = document.getElementById("productContainer");
  if (container) {
    products.forEach(function(product) {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML =
        '<img src="' + product.image + '" alt="' + product.name + '">' +
        '<h3>' + product.name + '</h3>' +
        '<p>' + product.price + '</p>';
      card.onclick = function() {
        showProductDetail(product);
      };
      container.appendChild(card);
    });
  }

  const orderForm = document.getElementById("modalOrderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("custName").value;
      const phone = document.getElementById("custPhone").value;
      const email = document.getElementById("custEmail").value;
      const address = document.getElementById("custAddress").value;
      const quantity = parseInt(document.getElementById("custQuantity").value);

      const productName = document.getElementById("modalProductName").innerText;
      const priceStr = document.getElementById("modalProductPrice").innerText;
      const price = parseInt(priceStr.replace(/[^\d]/g, ""));

      const total = price * quantity;
      const discount = Math.round(total * 0.05);
      const finalTotal = total - discount;

      const orderData = {
        name: name,
        phone: phone,
        email: email,
        address: address,
        items: [
          {
            product: productName,
            quantity: quantity,
            cost: total
          }
        ],
        total: total,
        discount: discount,
        finalTotal: finalTotal
      };

      fetch(" http://localhost:3000/send-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      })
        .then(function(res) { return res.json(); })
        .then(function(response) {
          if (response.success) {
            document.getElementById("modalOrderSuccess").style.display = "block";
            setTimeout(function() {
              closeProductDetail();
            }, 2500);
          } else {
            alert("❌ Order failed. Try again.");
          }
        })
        .catch(function(err) {
          console.error("Fetch error:", err);
          alert("⚠️ Server error. Try again later.");
        });
    });
  }
};

// Modal handlers
function showProductDetail(product) {
  document.getElementById("modalProductImage").src = product.image;
  document.getElementById("modalProductName").innerText = product.name;
  document.getElementById("modalProductPrice").innerText = product.price;
  document.getElementById("modalOrderSuccess").style.display = "none";
  document.getElementById("productDetailModal").style.display = "flex";
}

function closeProductDetail() {
  document.getElementById("productDetailModal").style.display = "none";
}
