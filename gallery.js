// Gallery data — add entries here to populate the site.
// Each item needs: src (image/gif URL), title, and category
// ("animated", "real", or "illustrated").
const items = [
  {
    src: "https://media.giphy.com/media/GdB8NR6X3Qk3Rye0on/giphy.gif",
    title: "The Classic Trip",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/xtOFm5KRw96aCpGhKO/giphy.gif",
    title: "Escalator? More Like EscaFAILter",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/J5f9W48uQqv7y/giphy.gif",
    title: "Down She Goes",
    category: "animated"
  },
  {
    src: "https://media.giphy.com/media/JX63sWkDB6mPe/giphy.gif",
    title: "Awkward Stair Moment",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/rw0v2vXj6QIFBjB7as/giphy.gif",
    title: "Homer Takes a Tumble",
    category: "illustrated"
  },
  {
    src: "https://media.giphy.com/media/l5RpjJ2MvYmiY/giphy.gif",
    title: "Full Commitment",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/3oEdv2YXXWYTxg1yEM/giphy.gif",
    title: "Dramatic Tumble",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/w8qCePZQtoav6/giphy.gif",
    title: "The Stair Slide",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/c0moSvyhT8BSR5mWii/giphy.gif",
    title: "Cartoon Catastrophe",
    category: "illustrated"
  },
  {
    src: "https://media.giphy.com/media/Sb4xjwjTBWP46f3ZxO/giphy.gif",
    title: "Tumbling Down",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/3o85xvY2bnqZHzxpHG/giphy.gif",
    title: "Graceful Exit",
    category: "animated"
  },
  {
    src: "https://media.giphy.com/media/14aLuWEyopPrFK/giphy.gif",
    title: "Unexpected Descent",
    category: "real"
  },
  {
    src: "https://media.giphy.com/media/xHS1esxA8TatsppOqN/giphy.gif",
    title: "Gravity Always Wins",
    category: "animated"
  }
];

// DOM refs
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let activeFilter = "all";
let currentIndex = -1;

function filteredItems() {
  if (activeFilter === "all") return items;
  return items.filter(i => i.category === activeFilter);
}

function renderGallery() {
  const list = filteredItems();
  if (list.length === 0) {
    gallery.innerHTML = '<p class="empty-state">No falls in this category yet. Add some!</p>';
    return;
  }
  gallery.innerHTML = list.map((item, i) => `
    <div class="card" data-index="${i}">
      <img src="${item.src}" alt="${item.title}" loading="lazy">
      <div class="card-info">
        <div class="card-title">${item.title}</div>
        <span class="card-tag">${item.category}</span>
      </div>
    </div>
  `).join("");
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderGallery();
  });
});

// Open lightbox
gallery.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  currentIndex = parseInt(card.dataset.index, 10);
  showLightbox();
});

function showLightbox() {
  const list = filteredItems();
  const item = list[currentIndex];
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.title;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.src = "";
  currentIndex = -1;
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener("click", e => {
  e.stopPropagation();
  const list = filteredItems();
  currentIndex = (currentIndex - 1 + list.length) % list.length;
  showLightbox();
});

lightboxNext.addEventListener("click", e => {
  e.stopPropagation();
  const list = filteredItems();
  currentIndex = (currentIndex + 1) % list.length;
  showLightbox();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightboxPrev.click();
  if (e.key === "ArrowRight") lightboxNext.click();
});

// Initial render
renderGallery();
