// ===================================
// Smooth Scrolling
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      // Close mobile menu if open
      navMenu.classList.remove("active")
      navToggle.classList.remove("active")
    }
  })
})

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// ===================================
// Mobile Navigation Toggle
// ===================================
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  navToggle.classList.toggle("active")
})

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  }
})

// ===================================
// Parallax Effect on Hero
// ===================================
const heroBackground = document.querySelector(".hero-background")

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// ===================================
// Scroll Reveal Animations
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe all elements with fade-in classes
document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right").forEach((el) => {
  observer.observe(el)
})

// ===================================
// Lazy Loading Images
// ===================================
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target
      img.src = img.src // Trigger load
      img.classList.add("loaded")
      observer.unobserve(img)
    }
  })
})

document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
  imageObserver.observe(img)
})

// ===================================
// Gallery Lightbox
// ===================================
const lightbox = document.getElementById("lightbox")
const lightboxImage = document.querySelector(".lightbox-image")
const lightboxClose = document.querySelector(".lightbox-close")
const lightboxPrev = document.querySelector(".lightbox-prev")
const lightboxNext = document.querySelector(".lightbox-next")
const lightboxCounter = document.querySelector(".lightbox-counter")
const galleryItems = document.querySelectorAll(".gallery-item")

let currentImageIndex = 0
const images = Array.from(galleryItems).map((item) => item.querySelector("img").src)

// Open lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentImageIndex = index
    openLightbox()
  })
})

function openLightbox() {
  lightbox.classList.add("active")
  updateLightboxImage()
  document.body.style.overflow = "hidden"
}

function closeLightbox() {
  lightbox.classList.remove("active")
  document.body.style.overflow = ""
}

function updateLightboxImage() {
  lightboxImage.src = images[currentImageIndex]
  lightboxCounter.textContent = `${currentImageIndex + 1} / ${images.length}`
}

// Close lightbox
lightboxClose.addEventListener("click", closeLightbox)
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox()
  }
})

// Navigate lightbox
lightboxPrev.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
  updateLightboxImage()
})

lightboxNext.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % images.length
  updateLightboxImage()
})

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return

  if (e.key === "Escape") {
    closeLightbox()
  } else if (e.key === "ArrowLeft") {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
    updateLightboxImage()
  } else if (e.key === "ArrowRight") {
    currentImageIndex = (currentImageIndex + 1) % images.length
    updateLightboxImage()
  }
})

// ===================================
// Contact Form
// ===================================
const contactForm = document.getElementById("contact-form")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  // Simple validation
  if (name && email && message) {
    alert("Message sent! Thank you for reaching out.")
    contactForm.reset()
  } else {
    alert("Please fill in all fields.")
  }
})

// ===================================
// Back to Top Button
// ===================================
const backToTopButton = document.getElementById("back-to-top")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 500) {
    backToTopButton.classList.add("visible")
  } else {
    backToTopButton.classList.remove("visible")
  }
})

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// ===================================
// Dark/Light Mode Toggle
// ===================================
const themeToggle = document.getElementById("theme-toggle")
const body = document.body

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem("theme") || "dark"
if (currentTheme === "light") {
  body.classList.add("light-mode")
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode")

  // Save preference to localStorage
  const theme = body.classList.contains("light-mode") ? "light" : "dark"
  localStorage.setItem("theme", theme)
})

// ===================================
// Update Footer Year
// ===================================
document.getElementById("year").textContent = new Date().getFullYear()

// ===================================
// Performance: Debounce Scroll Events
// ===================================
function debounce(func, wait = 10, immediate = true) {
  let timeout
  return function () {
    const args = arguments
    const later = () => {
      timeout = null
      if (!immediate) func.apply(this, args)
    }
    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    if (callNow) func.apply(this, args)
  }
}

// Apply debounce to scroll-heavy functions
const debouncedScroll = debounce(() => {
  // Additional scroll-based animations can be added here
})

window.addEventListener("scroll", debouncedScroll)

// ===================================
// Console Log for Debugging
// ===================================
console.log("[v0] Athlete portfolio website loaded successfully")
console.log("[v0] Theme:", localStorage.getItem("theme") || "dark")
console.log("[v0] Gallery images:", images.length)