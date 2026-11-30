"use strict";

const gImgs = [];

function createImgs() {
  for (let i = 1; i <= 18; i++) {
    gImgs.push({
      id: i,
      url: `imgs/meme-imgs (square)/${i}.jpg`,
      keywords: [],
    });
  }
}

var gMeme = {
  selectedImgId: 1,
  selectedLineIdx: 0,
  lines: [
    {
      txt: "HELLO MEME",
      size: 40,
      color: "#ffffff",
      font: "Impact",
      align: "center",
      strokeColor: "#000000",
      posX: null,
      posY: null,
    },
    {
      txt: "SECOND LINE",
      size: 40,
      color: "#ffffff",
      font: "Impact",
      align: "center",
      strokeColor: "#000000",
      posX: null,
      posY: null,
    },
  ],
};

var gKeywordSearchCountMap = { funny: 12, cat: 16, baby: 2 };

function getMeme() {
  return gMeme;
}

function getImgById(imgId) {
  return gImgs.find((img) => img.id === imgId);
}

function getImgs() {
  return gImgs;
}

function setImg(imgId) {
  gMeme.selectedImgId = imgId;
}

function setLineTxt(txt) {
  gMeme.lines[gMeme.selectedLineIdx].txt = txt;
}

function setLineColor(color) {
  gMeme.lines[gMeme.selectedLineIdx].color = color;
}

function changeLineSize(diff) {
  gMeme.lines[gMeme.selectedLineIdx].size += diff;

  if (gMeme.lines[gMeme.selectedLineIdx].size < 10) {
    gMeme.lines[gMeme.selectedLineIdx].size = 10;
  }

  if (gMeme.lines[gMeme.selectedLineIdx].size > 80) {
    gMeme.lines[gMeme.selectedLineIdx].size = 80;
  }
}

function addLine() {
  gMeme.lines.push({
    txt: "NEW LINE",
    size: 40,
    color: "#ffffff",
    font: "Impact",
    align: "center",
    strokeColor: "#000000",
    posX: null,
    posY: null,
  });

  gMeme.selectedLineIdx = gMeme.lines.length - 1;
}

function switchLine() {
  gMeme.selectedLineIdx++;

  if (gMeme.selectedLineIdx === gMeme.lines.length) {
    gMeme.selectedLineIdx = 0;
  }
}

function setSelectedLine(lineIdx) {
  gMeme.selectedLineIdx = lineIdx;
}

function setLineFont(font) {
  gMeme.lines[gMeme.selectedLineIdx].font = font;
}

function setLineAlign(align) {
  gMeme.lines[gMeme.selectedLineIdx].align = align;
  gMeme.lines[gMeme.selectedLineIdx].posX = null;
}

function setStrokeColor(color) {
  gMeme.lines[gMeme.selectedLineIdx].strokeColor = color;
}

function moveLine(diff) {
  gMeme.lines[gMeme.selectedLineIdx].posY += diff;
}

function deleteLine() {
  gMeme.lines.splice(gMeme.selectedLineIdx, 1);

  if (gMeme.selectedLineIdx >= gMeme.lines.length) {
    gMeme.selectedLineIdx = gMeme.lines.length - 1;
  }
}
