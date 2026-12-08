const books = [
  { id: 1, title: "The Quiet Orchard", author: "Lena Hart", cat: "fiction", price: 14.99, rating: 4.8, c1: "#2f4a3a", c2: "#d9a441", shape: "sun" },
  { id: 2, title: "Salt and Silver", author: "Marco Venn", cat: "fiction", price: 12.5, rating: 4.6, c1: "#3c5a73", c2: "#e8dcc4", shape: "waves" },
  { id: 3, title: "A House of Small Lights", author: "Aziza Karim", cat: "fiction", price: 16, old: 20, rating: 4.9, c1: "#7a3b2e", c2: "#f0c987", shape: "window" },
  { id: 4, title: "The Ninth Key", author: "Daniel Roe", cat: "mystery", price: 13.99, rating: 4.7, c1: "#c8643b", c2: "#f5e6c8", shape: "arch" },
  { id: 5, title: "Fog Over Harbour Street", author: "Ivy Calder", cat: "mystery", price: 11.99, old: 15, rating: 4.5, c1: "#4a4e57", c2: "#cfd6dc", shape: "waves" },
  { id: 6, title: "Who Took the Moon", author: "Rustam Aliev", cat: "mystery", price: 15.5, rating: 4.6, c1: "#1f2a44", c2: "#f2d27a", shape: "sun" },
  { id: 7, title: "Tiny Universe", author: "Mira Sol", cat: "science", price: 18, rating: 4.8, c1: "#24324a", c2: "#9cc3d5", shape: "rings" },
  { id: 8, title: "How Rivers Think", author: "Paul Okafor", cat: "science", price: 17.5, rating: 4.4, c1: "#2e5e5a", c2: "#bfe0d6", shape: "waves" },
  { id: 9, title: "The Clockwork Brain", author: "Sara Lind", cat: "science", price: 19.99, old: 24, rating: 4.7, c1: "#5b3a5e", c2: "#e7c6d9", shape: "rings" },
  { id: 10, title: "Slow Mornings", author: "Hana Mori", cat: "growth", price: 12.99, rating: 4.6, c1: "#d9a441", c2: "#2f4a3a", shape: "sun" },
  { id: 11, title: "Small Steps, Big Year", author: "Tom Reyes", cat: "growth", price: 14, rating: 4.5, c1: "#8a9a5b", c2: "#f5f0e6", shape: "arch" },
  { id: 12, title: "The Art of Paying Attention", author: "June Park", cat: "growth", price: 16.5, rating: 4.9, c1: "#b8863b", c2: "#fdf3dc", shape: "window" }
];

const names = { fiction: "Fiction", mystery: "Mystery", science: "Science", growth: "Self-growth" };
const state = { cat: "all", sort: "popular", word: "" };
const cart = JSON.parse(localStorage.getItem("folioCart")) || {};
const liked = JSON.parse(localStorage.getItem("folioLiked")) || [];

function money(value) {
  return "$" + value.toFixed(2);
}

function save() {
  localStorage.setItem("folioCart", JSON.stringify(cart));
  localStorage.setItem("folioLiked", JSON.stringify(liked));
}

function findBook(id) {
  return books.find((book) => book.id === id);
}

function coverHTML(book) {
  return `<div class="book" style="--c1:${book.c1};--c2:${book.c2}">
    <div class="cover"><small>Folio Press</small><b>${book.title}</b><i>${book.author}</i><span class="shape shape-${book.shape}"></span></div>
  </div>`;
}

function cardHTML(book, i) {
  const heart = liked.includes(book.id) ? " is-on" : "";
  const old = book.old ? ` <s>${money(book.old)}</s>` : "";
  return `<article class="card" style="--d:${(i % 4) * 0.08}s">
    <div class="card-shelf">
      ${coverHTML(book)}
      ${book.old ? '<span class="sale">Sale</span>' : ""}
      <button class="like${heart}" data-like="${book.id}" aria-label="Save book"><svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg></button>
    </div>
    <span class="card-cat">${names[book.cat]}</span>
    <h3>${book.title}</h3>
    <p class="card-author">${book.author} · <span class="stars">★</span> ${book.rating}</p>
    <div class="card-foot">
      <span class="price">${money(book.price)}${old}</span>
      <button class="add-btn" data-add="${book.id}">Add to cart</button>
    </div>
  </article>`;
}

function renderBooks() {
  const list = books.filter((book) => {
    const okCat = state.cat === "all" || book.cat === state.cat;
    return okCat && (book.title + book.author).toLowerCase().includes(state.word);
  });

  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);

  document.getElementById("bookGrid").innerHTML = list.map(cardHTML).join("");
  document.getElementById("resultCount").textContent = list.length + (list.length === 1 ? " book" : " books");
  document.getElementById("emptyState").hidden = list.length > 0;
  document.querySelectorAll(".card").forEach((card) => observer.observe(card));
}

function renderCart() {
  const ids = Object.keys(cart).map(Number);
  let count = 0;
  let total = 0;

  document.getElementById("cartList").innerHTML = ids.length
    ? ids.map((id) => {
        const book = findBook(id);
        count += cart[id];
        total += book.price * cart[id];
        return `<div class="cart-item">
          ${coverHTML(book)}
          <div class="cart-info"><b>${book.title}</b><small>${book.author}</small>
            <div class="qty"><button data-qty="${id}" data-step="-1">−</button><span>${cart[id]}</span><button data-qty="${id}" data-step="1">+</button></div>
          </div>
          <b class="cart-price">${money(book.price * cart[id])}</b>
        </div>`;
      }).join("")
    : '<p class="cart-empty">Your cart is empty. Pick a book from the shelves.</p>';

  const left = 35 - total;
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("freeFill").style.width = Math.min(100, (total / 35) * 100) + "%";
  document.getElementById("freeText").textContent = left > 0 ? "Add " + money(left) + " more for free delivery" : "You have free delivery";
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
  renderCart();
  showToast(findBook(id).title + " added to cart");
}

document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  const like = event.target.closest("[data-like]");
  const qty = event.target.closest("[data-qty]");

  if (add) addToCart(Number(add.dataset.add));

  if (like) {
    const id = Number(like.dataset.like);
    liked.includes(id) ? liked.splice(liked.indexOf(id), 1) : liked.push(id);
    like.classList.toggle("is-on");
    save();
  }

  if (qty) {
    const id = Number(qty.dataset.qty);
    cart[id] += Number(qty.dataset.step);
    if (cart[id] < 1) delete cart[id];
    save();
    renderCart();
  }

  if (!event.target.closest("#sortBox")) document.getElementById("sortBox").classList.remove("open");
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.cat = chip.dataset.cat;
    document.querySelectorAll(".chip").forEach((item) => item.classList.toggle("active", item === chip));
    renderBooks();
  });
});

document.getElementById("sortBtn").addEventListener("click", () => document.getElementById("sortBox").classList.toggle("open"));

document.querySelectorAll("[data-sort]").forEach((option) => {
  option.addEventListener("click", () => {
    state.sort = option.dataset.sort;
    document.getElementById("sortLabel").textContent = option.textContent;
    document.querySelectorAll("[data-sort]").forEach((item) => item.classList.toggle("active", item === option));
    document.getElementById("sortBox").classList.remove("open");
    renderBooks();
  });
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  state.word = event.target.value.trim().toLowerCase();
  renderBooks();
});

document.getElementById("heroGo").addEventListener("click", () => {
  const word = document.getElementById("heroSearch").value;
  document.getElementById("searchInput").value = word;
  state.word = word.trim().toLowerCase();
  renderBooks();
  document.getElementById("books").scrollIntoView({ behavior: "smooth" });
});

function toggleCart(open) {
  document.getElementById("drawer").classList.toggle("open", open);
  document.getElementById("overlay").classList.toggle("show", open);
}

document.getElementById("cartOpen").addEventListener("click", () => toggleCart(true));
document.getElementById("cartClose").addEventListener("click", () => toggleCart(false));
document.getElementById("overlay").addEventListener("click", () => toggleCart(false));

document.getElementById("checkout").addEventListener("click", () => {
  if (!Object.keys(cart).length) return showAlert("Your cart is empty", "Add a book first, then come back here.");
  const total = document.getElementById("cartTotal").textContent;
  Object.keys(cart).forEach((id) => delete cart[id]);
  save();
  renderCart();
  toggleCart(false);
  showAlert("Thank you!", "Your order for " + total + " is on its way. It will arrive in two days.");
});

document.getElementById("newsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("newsEmail");
  if (!email.value.includes("@")) return showAlert("Check your email", "Please write a real email address.");
  showAlert("You are in", "The first recommendation arrives this Friday.");
  email.value = "";
});

function showAlert(title, text) {
  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertText").textContent = text;
  document.getElementById("alert").classList.add("show");
}

document.getElementById("alertOk").addEventListener("click", () => document.getElementById("alert").classList.remove("show"));

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.querySelector("span").textContent = text;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

window.addEventListener("scroll", () => {
  document.getElementById("header").classList.toggle("is-scrolled", window.scrollY > 10);
});

document.querySelector(".nav").addEventListener("click", () => (document.getElementById("navToggle").checked = false));
setTimeout(() => document.body.classList.replace("is-loading", "is-ready"), 1600);
renderBooks();
renderCart();
