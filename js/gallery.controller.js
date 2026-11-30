"use strict";

let gHasOpenedEditor = false;
let gEditorScrollY = 0;
let gShowAllKeywords = false;

function renderGallery(keyword = "") {
  const imgs = keyword ? filterImgs(keyword) : getImgs();
  const elGallery = document.querySelector(".gallery-grid");

  if (!imgs.length) {
    elGallery.innerHTML = `
      <div class="no-results">
        <h2>No results found</h2>
        <p>Try searching for a different keyword.</p>
      </div>
    `;
    return;
  }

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

function onSearchImgs(keyword) {
  renderGallery(keyword.toLowerCase().trim());
}

function onKeywordClick(keyword) {
  const elSearch = document.querySelector(".gallery-search");
  elSearch.value = keyword;

  increaseKeywordCount(keyword);
  onSearchImgs(keyword);
  renderKeywords();
}

function renderKeywords() {
  let keywords = getKeywords().sort(
    (a, b) => getKeywordSearchCount(b) - getKeywordSearchCount(a),
  );

  if (!gShowAllKeywords) {
    keywords = keywords.slice(0, 4);
  }

  const elKeywordList = document.querySelector(".keyword-list");

  const strHTMLs = keywords.map((word) => {
    const count = getKeywordSearchCount(word);
    const size = 16 + Math.min(count * 4, 16);

    return `<span style="--keyword-size: ${size}px" onclick="onKeywordClick('${word}')">${word}</span>`;
  });

  elKeywordList.innerHTML = strHTMLs.join("");
}

function onSearchKeyDown(ev) {
  if (ev.key !== "Enter" || ev.repeat) return;

  const keyword = ev.currentTarget.value.toLowerCase().trim();

  increaseKeywordCount(keyword);
  renderKeywords();
}

function onToggleKeywords() {
  gShowAllKeywords = !gShowAllKeywords;

  const elBtn = document.querySelector(".btn-more");
  elBtn.innerText = gShowAllKeywords ? "Less" : "More";

  renderKeywords();
}
