const burger = document.getElementById("burger");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

// Ochish
burger.addEventListener("click", () => {
  mobileMenu.classList.add("active");
  burger.style.display = "none";
  closeBtn.style.display = "block";
});

// Yopish
closeBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  closeBtn.style.display = "none";
  burger.style.display = "block";
});

// Ekran resize paytida tekshirish
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    mobileMenu.classList.remove("active");
    closeBtn.style.display = "none";
    burger.style.display = "none"; // PC da burger chiqmaydi
  } else {
    burger.style.display = "block";
  }
});
