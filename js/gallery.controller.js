"use strict";

let gHasOpenedEditor = false;
let gEditorScrollY = 0;

function renderGallery() {
  const imgs = getImgs();
  const elGallery = document.querySelector(".gallery-grid");

  const strHTMLs = imgs.map(
    (img) => `<img src="${img.url}" onclick="onImgSelect(${img.id})">`,
  );

  elGallery.innerHTML = strHTMLs.join("");
}

function onImgSelect(imgId) {
  gHasOpenedEditor = true;
  gEditorScrollY = 0;

  setImg(imgId);

  const elGallery = document.querySelector(".gallery");
  const elEditor = document.querySelector(".editor");

  elGallery.hidden = true;
  elEditor.hidden = false;

  renderMeme();
}

function onShowGallery() {
  const elGallery = document.querySelector(".gallery");
  const elEditor = document.querySelector(".editor");

  if (!elEditor.hidden) {
    gEditorScrollY = window.scrollY;
  }

  elEditor.hidden = true;
  elGallery.hidden = false;
}

function onReturnToEditor() {
  if (!gHasOpenedEditor) return;

  const elGallery = document.querySelector(".gallery");
  const elEditor = document.querySelector(".editor");

  if (!elEditor.hidden) return;

  elGallery.hidden = true;
  elEditor.hidden = false;

  renderMeme();

  requestAnimationFrame(() => {
    window.scrollTo(0, gEditorScrollY);
  });
}