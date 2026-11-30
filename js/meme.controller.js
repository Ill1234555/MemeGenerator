"use strict";

let gElCanvas;
let gCtx;
let gDrag = null;
const gStickerImgs = {};

let gStickerPage = 0;

const gStickerOptions = [
  "angry",
  "grin",
  "scared",
  "sad",
  "😂",
  "😍",
  "😎",
  "🤔",
  "💀",
  "🔥",
  "❤️",
  "👑",
];

const gMoveIcon = new Image();
gMoveIcon.src = "imgs/icon-move-line.png";

const FRAME_PADDING = 20;
const MOVE_ICON_RADIUS = 15;

function initMemeEditor() {
  gElCanvas = document.querySelector("canvas");
  gCtx = gElCanvas.getContext("2d");

  const stickers = ["angry", "grin", "scared", "sad"];

  stickers.forEach((sticker) => {
    const img = new Image();

    gStickerImgs[sticker] = img;
    img.src = `imgs/sticker-${sticker}.png`;
  });

  renderStickers();
}

function renderMeme(showFrame = true, onRendered = null) {
  const meme = getMeme();
  const line = meme.lines[meme.selectedLineIdx];

  const elInput = document.querySelector(".meme-txt");
  elInput.value = line ? line.txt : "";

  const elColor = document.querySelector(".meme-color");
  elColor.value = line ? line.color : "#ffffff";

  const elFont = document.querySelector(".font-select");
  elFont.value = line ? line.font : "Impact";

  const elStrokeColor = document.querySelector(".stroke-color");
  elStrokeColor.value = line ? line.strokeColor : "#000000";

  elInput.disabled = !line || !!line.sticker;
  elColor.disabled = !line || !!line.sticker;
  elFont.disabled = !line || !!line.sticker;
  elStrokeColor.disabled = !line || !!line.sticker;

  const elButtons = document.querySelectorAll(
    ".text-controls button, .btn-switch, .btn-delete",
  );

  for (let i = 0; i < elButtons.length; i++) {
    elButtons[i].disabled = !line;
  }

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

      if (currLine.posY === null) {
        if (currLine.sticker) y = gElCanvas.height / 2;
        else if (i === 0) y = 95;
        else if (i === 1) y = gElCanvas.height - 100;
        else y = gElCanvas.height / 2;

        currLine.posY = y;
      }

      y = currLine.posY;

      let x;

      if (currLine.posX === null) {
        if (currLine.align === "left") x = 20;
        else if (currLine.align === "right") x = gElCanvas.width - 20;
        else x = gElCanvas.width / 2;

        currLine.posX = x;
      }

      x = currLine.posX;

      let fontSize = currLine.size;

      gCtx.font = `${fontSize}px ${currLine.font}`;
      gCtx.textAlign = currLine.align;
      gCtx.textBaseline = "middle";

      const padding = FRAME_PADDING;
      const maxWidth = gElCanvas.width - 80;
      const maxHeight = gElCanvas.height - padding * 2 - 8;

      let wrappedLines = wrapText(currLine.txt, maxWidth);
      let lineHeight = fontSize * 1.2;

      while (wrappedLines.length * lineHeight > maxHeight && fontSize > 1) {
        fontSize--;

        gCtx.font = `${fontSize}px ${currLine.font}`;
        wrappedLines = wrapText(currLine.txt, maxWidth);
        lineHeight = fontSize * 1.2;
      }

      if (!wrappedLines.length) wrappedLines.push("");

      const textWidth = currLine.sticker
        ? currLine.size
        : Math.max(...wrappedLines.map((txt) => gCtx.measureText(txt).width));

      const textHeight = currLine.sticker
        ? currLine.size
        : wrappedLines.length * lineHeight;

      let startX;

      if (currLine.align === "left") {
        startX = x;
      } else if (currLine.align === "right") {
        startX = x - textWidth;
      } else {
        startX = x - textWidth / 2;
      }

      startX = Math.max(
        padding + 4,
        Math.min(
          startX,
          gElCanvas.width - textWidth - padding - MOVE_ICON_RADIUS - 4,
        ),
      );

      let startY = Math.max(
        padding + 4,
        Math.min(
          y - textHeight / 2,
          gElCanvas.height - textHeight - padding - 4,
        ),
      );

      if (currLine.align === "left") {
        x = startX;
      } else if (currLine.align === "right") {
        x = startX + textWidth;
      } else {
        x = startX + textWidth / 2;
      }

      currLine.x = startX;
      currLine.y = startY;
      currLine.width = textWidth;
      currLine.height = textHeight;

      if (i === meme.selectedLineIdx && showFrame) {
        gCtx.beginPath();
        gCtx.strokeStyle = "#ffffff66";
        gCtx.fillStyle = "#ffffff33";
        gCtx.lineWidth = 2;

        gCtx.roundRect(
          startX - padding,
          startY - padding,
          textWidth + padding * 2,
          textHeight + padding * 2,
          25,
        );

        gCtx.fill();
        gCtx.stroke();

        const iconX = startX + textWidth + padding;
        const iconY = startY + textHeight / 2;

        gCtx.beginPath();
        gCtx.fillStyle = "#e9edf2";

        gCtx.arc(iconX, iconY, MOVE_ICON_RADIUS, 0, Math.PI * 2);

        gCtx.fill();

        if (gMoveIcon.complete && gMoveIcon.naturalWidth) {
          gCtx.drawImage(gMoveIcon, iconX - 11, iconY - 11, 22, 22);
        }
      }

      if (currLine.sticker) {
        const stickerImg = gStickerImgs[currLine.sticker];

        if (!stickerImg) {
          gCtx.font = `${currLine.size * 0.85}px Arial`;
          gCtx.textAlign = "center";
          gCtx.textBaseline = "middle";
          gCtx.fillStyle = "#ffffff";

          gCtx.fillText(
            currLine.sticker,
            startX + textWidth / 2,
            startY + textHeight / 2,
            textWidth,
          );
        } else if (stickerImg.complete && stickerImg.naturalWidth) {
          const stickerScale = Math.min(
            textWidth / stickerImg.naturalWidth,
            textHeight / stickerImg.naturalHeight,
          );

          const width = stickerImg.naturalWidth * stickerScale;
          const height = stickerImg.naturalHeight * stickerScale;

          gCtx.drawImage(
            stickerImg,
            startX + (textWidth - width) / 2,
            startY + (textHeight - height) / 2,
            width,
            height,
          );
        }
      } else {
        gCtx.fillStyle = currLine.color;
        gCtx.strokeStyle = currLine.strokeColor;
        gCtx.lineWidth = 2;

        for (let j = 0; j < wrappedLines.length; j++) {
          const lineY = startY + lineHeight / 2 + j * lineHeight;

          gCtx.strokeText(wrappedLines[j], x, lineY);
          gCtx.fillText(wrappedLines[j], x, lineY);
        }
      }
    }
    if (onRendered) onRendered();
  };

  img.src = selectedImg.url;
}

function onSetLineTxt(txt) {
  setLineTxt(txt);
  renderMeme();
}

function onDownloadMeme(ev) {
  ev.preventDefault();

  renderMeme(false, () => {
    const elDownload = document.createElement("a");

    elDownload.href = gElCanvas.toDataURL("image/jpeg");
    elDownload.download = "meme.jpg";

    document.body.appendChild(elDownload);
    elDownload.click();
    elDownload.remove();

    renderMeme();
  });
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

function onSetLineFont(font) {
  setLineFont(font);
  renderMeme();
}

function onSetLineAlign(align) {
  setLineAlign(align);
  renderMeme();
}

function onSetStrokeColor(color) {
  setStrokeColor(color);
  renderMeme();
}

function onMoveLine(diff) {
  moveLine(diff);
  renderMeme();
}

function wrapText(txt, maxWidth) {
  const words = txt.split(" ");
  const lines = [];
  let currLine = "";

  for (let i = 0; i < words.length; i++) {
    const word = words[i];

    if (gCtx.measureText(word).width > maxWidth) {
      const parts = splitLongWord(word, maxWidth);

      if (currLine !== "") {
        lines.push(currLine);
      }

      lines.push(...parts);
      currLine = "";
      continue;
    }

    const testLine = currLine ? currLine + " " + word : word;
    const testWidth = gCtx.measureText(testLine).width;

    if (testWidth > maxWidth && currLine !== "") {
      lines.push(currLine);
      currLine = word;
    } else {
      currLine = testLine;
    }
  }

  if (currLine !== "") {
    lines.push(currLine);
  }

  return lines;
}

function splitLongWord(word, maxWidth) {
  const parts = [];
  let currPart = "";

  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    const testPart = currPart + char;
    const testWidth = gCtx.measureText(testPart).width;

    if (testWidth > maxWidth && currPart !== "") {
      parts.push(currPart);
      currPart = char;
    } else {
      currPart = testPart;
    }
  }

  parts.push(currPart);
  return parts;
}

function getCanvasPoint(ev) {
  const rect = gElCanvas.getBoundingClientRect();

  return {
    x: (ev.clientX - rect.left) * (gElCanvas.width / rect.width),

    y: (ev.clientY - rect.top) * (gElCanvas.height / rect.height),
  };
}

function onCanvasDown(ev) {
  const { x, y } = getCanvasPoint(ev);
  const meme = getMeme();
  const line = meme.lines[meme.selectedLineIdx];

  if (!line) return;

  const iconX = line.x + line.width + FRAME_PADDING;
  const iconY = line.y + line.height / 2;

  const distance = Math.hypot(x - iconX, y - iconY);

  if (distance <= MOVE_ICON_RADIUS) {
    let startX = line.x;

    if (line.align === "center") {
      startX += line.width / 2;
    } else if (line.align === "right") {
      startX += line.width;
    }

    gDrag = {
      line,
      offsetX: x - startX,
      offsetY: y - (line.y + line.height / 2),
    };

    gElCanvas.setPointerCapture(ev.pointerId);
    return;
  }

  for (let i = meme.lines.length - 1; i >= 0; i--) {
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

function onCanvasMove(ev) {
  if (!gDrag) return;

  const { x, y } = getCanvasPoint(ev);

  gDrag.line.posX = x - gDrag.offsetX;
  gDrag.line.posY = y - gDrag.offsetY;

  renderMeme();
}

function onCanvasUp() {
  gDrag = null;
}

function onDeleteLine() {
  deleteLine();
  renderMeme();
}

function onAddSticker(sticker) {
  addSticker(sticker);

  const img = gStickerImgs[sticker];

  if (!img || (img.complete && img.naturalWidth)) {
    renderMeme();
  } else {
    img.onload = () => renderMeme();
  }
}

function renderStickers() {
  const start = gStickerPage * 4;
  const stickers = gStickerOptions.slice(start, start + 4);

  const elList = document.querySelector(".sticker-list");

  elList.innerHTML = stickers
    .map((sticker) => {
      const content = gStickerImgs[sticker]
        ? `<img src="imgs/sticker-${sticker}.png" alt="${sticker}">`
        : `<span class="sticker-emoji">${sticker}</span>`;

      return `<button onclick="onAddSticker('${sticker}')">${content}</button>`;
    })
    .join("");
}

function onChangeStickerPage(diff) {
  const pageCount = Math.ceil(gStickerOptions.length / 4);

  gStickerPage = (gStickerPage + diff + pageCount) % pageCount;

  renderStickers();
}
