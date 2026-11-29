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

  const elColor = document.querySelector('.meme-color');
  elColor.value = line.color;

  const selectedImg = getImgById(meme.selectedImgId);

  const img = new Image();

  img.onload = function () {
    gElCanvas.height = (img.naturalHeight * gElCanvas.width) / img.naturalWidth;

    gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height);

    for (var i = 0; i < meme.lines.length; i++) {
      var currLine = meme.lines[i];

      var y;
      if (i === 0) y = 50;
      else if (i === 1) y = gElCanvas.height - 20;
      else y = gElCanvas.height / 2;

      gCtx.font = `${currLine.size}px Impact`;
      gCtx.textAlign = "center";
      gCtx.fillStyle = currLine.color;
      gCtx.strokeStyle = "black";
      gCtx.lineWidth = 2;
      gCtx.strokeText(currLine.txt, gElCanvas.width / 2, y);
      gCtx.fillText(currLine.txt, gElCanvas.width / 2, y);

      if (i === meme.selectedLineIdx) {
        var textWidth = gCtx.measureText(currLine.txt).width;
        var textHeight = currLine.size;
        var startX = gElCanvas.width / 2 - textWidth / 2;
        var startY = y - textHeight;

        var padding = 5;

        gCtx.strokeStyle = "white";
        gCtx.strokeRect(
          startX - padding,
          startY - padding,
          textWidth + padding * 2,
          textHeight + padding * 2,
        );
      }
    }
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

function onAddLine() {
  addLine();
  renderMeme();
}

function onSwitchLine() {
  switchLine();
  renderMeme();
}
