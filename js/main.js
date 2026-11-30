"use strict";

function onInit() {
  createImgs();

  initMemeEditor();
  renderMeme();

  renderGallery();
  renderKeywords();
}

function onToggleMenu() {
  const elNav = document.querySelector("header nav");
  const elBtn = document.querySelector(".btn-menu");

  const isOpen = elNav.classList.toggle("menu-open");

  elBtn.classList.toggle("menu-open", isOpen);
  elBtn.setAttribute("aria-expanded", isOpen);
}

function closeMenu() {
  const elNav = document.querySelector("header nav");
  const elBtn = document.querySelector(".btn-menu");

  elNav.classList.remove("menu-open");
  elBtn.classList.remove("menu-open");
  elBtn.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (ev) => {
  if (!ev.target.closest(".btn-menu")) {
    closeMenu();
  }
});
