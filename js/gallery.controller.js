"use strict";

function renderGallery() {
  const imgs = getImgs();

  const elGallery = document.querySelector(".gallery-grid");

  const strHTMLs = imgs.map(
    (img) => `<img src="${img.url}" onclick="onImgSelect(${img.id})">`,
  );

  elGallery.innerHTML = strHTMLs.join("");
}

function onImgSelect(imgId) {
  setImg(imgId);
  renderMeme();

  const elGallery = document.querySelector(".gallery");
  const elEditor = document.querySelector(".editor");

  elGallery.hidden = true;
  elEditor.hidden = false;
}

function onShowGallery() {
  const elGallery = document.querySelector(".gallery");
  const elEditor = document.querySelector(".editor");

  elEditor.hidden = true;
  elGallery.hidden = false;
}

