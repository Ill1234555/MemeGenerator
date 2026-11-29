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

  const elColor = document.querySelector(".meme-color");
  elColor.value = line.color;

  const selectedImg = getImgById(meme.selectedImgId);

  const img = new Image();

  img.onload = function () {
    if (gElCanvas.clientWidth && gElCanvas.clientHeight) {
      gElCanvas.height =
        (gElCanvas.width * gElCanvas.clientHeight) / gElCanvas.clientWidth;
    }

    const scale = Math.max(
      gElCanvas.width / img.naturalWidth,
      gElCanvas.height / img.naturalHeight,
    );

    const imgWidth = img.naturalWidth * scale;
    const imgHeight = img.naturalHeight * scale;

    const imgX = (gElCanvas.width - imgWidth) / 2;
    const imgY = (gElCanvas.height - imgHeight) / 2;

    gCtx.drawImage(img, imgX, imgY, imgWidth, imgHeight);

    for (let i = 0; i < meme.lines.length; i++) {
      const currLine = meme.lines[i];

      let y;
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

      const textWidth = gCtx.measureText(currLine.txt).width;
      const textHeight = currLine.size;
      const startX = gElCanvas.width / 2 - textWidth / 2;
      const startY = y - textHeight;
      const padding = 5;

      currLine.x = startX;
      currLine.y = startY;
      currLine.width = textWidth;
      currLine.height = textHeight;

      if (i === meme.selectedLineIdx) {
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

function onCanvasClick(ev) {
  const x = ev.offsetX * (gElCanvas.width / gElCanvas.clientWidth);
  const y = ev.offsetY * (gElCanvas.height / gElCanvas.clientHeight);

  const meme = getMeme();

  for (let i = 0; i < meme.lines.length; i++) {
    const currLine = meme.lines[i];

    if (
      x >= currLine.x &&
      x <= currLine.x + currLine.width &&
      y >= currLine.y &&
      y <= currLine.y + currLine.height
    ) {
      setSelectedLine(i);
      renderMeme();
      break;
    }
  }
}
