// items & info reviews...
const itemInfo = [
  {
    id: 1,
    imgM: "images/mobile-image-hero-1.jpg",
    imgD: "images/desktop-image-hero-1.jpg",
    title: "Discover innovative ways to decorate",
    info: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
    alt: "Two white chairs at a table with a small bonsai tree",
  },
  {
    id: 2,
    imgM: "images/mobile-image-hero-2.jpg",
    imgD: "images/desktop-image-hero-2.jpg",
    title: "We are available all across the globe",
    info: "With stores all over the world, it's easy for you to find furniture for your home or place of business.Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
    alt: "A white chair with a small table and a lamp",
  },
  {
    id: 3,
    imgM: "images/mobile-image-hero-3.jpg",
    imgD: "images/desktop-image-hero-3.jpg",
    title: "Manufactured with the best materials",
    info: "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
    alt: "A black chair in a room",
  },
];

// Get UI Variables...

// nav variables for mobile...
const openBtn = document.querySelector(".open-btn");
const closeBtn = document.querySelector(".close-btn");
const navContainer = document.querySelector(".nav-container");

const itemImageM = document.getElementById("item-img-m");
const itemImageD = document.getElementById("item-img-d");
const titleText = document.getElementById("title");
const infoText = document.getElementById("info");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// ***********EVENT LISTENERS*************
openBtn.addEventListener("click", showLink);
closeBtn.addEventListener("click", hideLink);
nextBtn.addEventListener("click", nextItem);
prevBtn.addEventListener("click", prevItem);

// set starting item...
let currentItem = 0;

// Load Initial Item...
window.addEventListener("DOMContentLoaded", function () {
  showPerson();
});

// show person based on currentItem/item function...
function showPerson() {
  const item = itemInfo[currentItem];
  itemImageM.src = item["imgM"];
  itemImageD.srcset = item["imgD"];
  titleText.textContent = item["title"];
  infoText.textContent = item["info"];
  itemImageM.alt = item.alt;
}

// *************FUNCTIONS****************
// showLink function here...
function showLink() {
  navContainer.classList.add("menu-active");
  openBtn.setAttribute("aria-expanded", "true");
  closeBtn.focus();
}

// hideLink function here...
function hideLink() {
  navContainer.classList.remove("menu-active");
  openBtn.setAttribute("aria-expanded", "false");
  openBtn.focus();
}

// show next item...
function nextItem() {
  currentItem++;
  if (currentItem > itemInfo.length - 1) {
    currentItem = 0;
  }
  changeSlide();
}

// prev next item...
function prevItem() {
  currentItem--;
  if (currentItem < 0) {
    currentItem = itemInfo.length - 1;
  }
  changeSlide();
}

// Hero entrance animation
if (window.gsap) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from("#title, #info, .shop-now-btn", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.2,
      clearProps: "all",
    });
  });
}

// Slide transition (crossfade)
function changeSlide() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!window.gsap || reduceMotion) {
    showPerson();
    return;
  }

  const frame = document.querySelector(".hero-img-one");
  frame.querySelectorAll(".slide-ghost").forEach((old) => old.remove());

  // Temporary copy of the current picture, placed on top
  const ghost = document.createElement("img");
  ghost.src = itemImageM.currentSrc;
  ghost.alt = "";
  ghost.className = "slide-ghost";
  ghost.style.height = itemImageM.offsetHeight + "px";
  frame.querySelector("picture").after(ghost);

  showPerson();

  gsap.to(ghost, {
    opacity: 0,
    duration: 0.6,
    ease: "power1.inOut",
    onComplete: () => ghost.remove(),
  });

  gsap.fromTo(
    "#title, #info",
    { opacity: 0.2, y: 0 },
    { opacity: 1, y: 0, duration: 0.5, overwrite: true },
  );
}

// Load the slide images early so they're ready to fade in
const isDesktop = window.matchMedia("(min-width: 769px)").matches;

itemInfo.forEach((item) => {
  new Image().src = isDesktop ? item.imgD : item.imgM;
});

// Scroll reveal for the about section
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray(".about-center > *").forEach((block, index) => {
      gsap.from(block, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: index * 0.15,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: block,
          start: "top 85%",
          once: true,
        },
      });
    });
  });
}

// Close the mobile menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    navContainer.classList.contains("menu-active")
  ) {
    hideLink();
  }
});
