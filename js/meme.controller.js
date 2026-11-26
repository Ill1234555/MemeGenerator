"use strict";

let gElCanvas;
let gCtx;

function initMemeEditor() {
  gElCanvas = document.querySelector("canvas");
  gCtx = gElCanvas.getContext("2d");
}

function renderMeme() {
  const img = new Image();

  img.onload = function () {
    gElCanvas.height = (img.naturalHeight * gElCanvas.width) / img.naturalWidth;

    gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height);

    gCtx.font = "40px Impact";
    gCtx.textAlign = "center";
    gCtx.fillStyle = "white";
    gCtx.strokeStyle = "black";
    gCtx.lineWidth = "2";
    gCtx.strokeText("HELLO MEME", gElCanvas.width / 2, 50);

    gCtx.fillText("HELLO MEME", gElCanvas.width / 2, 50);
  };
  img.src = "imgs/meme-imgs (square)/1.jpg";
}
