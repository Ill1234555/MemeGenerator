"use strict";

const gImgs = [];

function createImgs() {
  const keywords = [
    ["funny", "men", "politics", "speech"],
    ["animal", "dog", "cute", "love"],
    ["animal", "dog", "baby", "sleep"],
    ["animal", "cat", "sleep", "cute"],
    ["baby", "success", "happy", "victory"],
    ["funny", "men", "aliens", "surprised"],
    ["baby", "funny", "surprised"],
    ["funny", "men", "movie", "sarcasm"],
    ["baby", "funny", "evil", "happy"],
    ["men", "politics", "happy", "laugh"],
    ["men", "love", "kiss"],
    ["men", "funny", "pointing"],
    ["men", "movie", "cheers", "celebration"],
    ["men", "movie", "serious", "matrix"],
    ["men", "movie", "fantasy"],
    ["men", "movie", "facepalm", "sad"],
    ["men", "politics", "serious"],
    ["funny", "movie", "cartoon", "animation"],
  ];

  for (let i = 1; i <= 18; i++) {
    gImgs.push({
      id: i,
      url: `imgs/meme-imgs (square)/${i}.jpg`,
      keywords: keywords[i - 1],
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

var gKeywordSearchCountMap =
  JSON.parse(localStorage.getItem("keywordCounts")) || {};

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
  const line = gMeme.lines[gMeme.selectedLineIdx];

  if (!line) return;

  const minSize = line.sticker ? 20 : 10;
  const maxSize = line.sticker ? 220 : 80;

  line.size += line.sticker ? diff * 3 : diff;

  if (line.size < minSize) {
    line.size = minSize;
  }

  if (line.size > maxSize) {
    line.size = maxSize;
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

function filterImgs(keyword) {
  return gImgs.filter((img) =>
    img.keywords.some((word) => word.includes(keyword)),
  );
}

function getKeywords() {
  const keywords = [];

  gImgs.forEach((img) => {
    img.keywords.forEach((word) => {
      if (!keywords.includes(word)) {
        keywords.push(word);
      }
    });
  });

  return keywords;
}

function getKeywordSearchCount(keyword) {
  return gKeywordSearchCountMap[keyword] || 0;
}

function increaseKeywordCount(keyword) {
  if (!getKeywords().includes(keyword)) return;

  gKeywordSearchCountMap[keyword] = getKeywordSearchCount(keyword) + 1;

  localStorage.setItem("keywordCounts", JSON.stringify(gKeywordSearchCountMap));
}

function addSticker(sticker) {
  gMeme.lines.push({
    sticker: sticker,
    txt: "",
    size: 70,
    color: "#ffffff",
    font: "Impact",
    align: "center",
    strokeColor: "#000000",
    posX: null,
    posY: null,
  });

  gMeme.selectedLineIdx = gMeme.lines.length - 1;
}
