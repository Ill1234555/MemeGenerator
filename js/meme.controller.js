"use strict";

let gElCanvas;
let gCtx;

function initMemeEditor() {
  gElCanvas = document.querySelector("canvas");
  gCtx = gElCanvas.getContext("2d");
}

function renderMeme() {
  const meme = getMeme();
  const line = meme.lines[meme.selectedLineIdx];
  const elInput = document.querySelector(".meme-txt");
  elInput.value = line.txt;

  const selectedImg = getImgById(meme.selectedImgId);

  const img = new Image();

  img.onload = function () {
    gElCanvas.height = (img.naturalHeight * gElCanvas.width) / img.naturalWidth;

    gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height);

    gCtx.font = `${line.size}px Impact`;
    gCtx.textAlign = "center";
    gCtx.fillStyle = line.color;
    gCtx.strokeStyle = "black";
    gCtx.lineWidth = 2;
    gCtx.strokeText(line.txt, gElCanvas.width / 2, 50);

    gCtx.fillText(line.txt, gElCanvas.width / 2, 50);
  };
  img.src = selectedImg.url;
}

function onSetLineTxt(txt) {
  setLineTxt(txt);
  renderMeme();
}

function onDownloadMeme() {
  const imgUrl = gElCanvas.toDataURL("image/jpeg");
  const elDownload = document.querySelector(".btn-download");
  elDownload.href = imgUrl;
}

function onSetLineColor(color) {
  setLineColor(color);
  renderMeme();
}

function onChangeLineSize(diff) {
  changeLineSize(diff);
  renderMeme();
}
