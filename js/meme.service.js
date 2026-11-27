var gImgs = [
  {
    id: 1,
    url: "imgs/meme-imgs (square)/1.jpg",
    keywords: ["trump", "politics"],
  },
  { id: 2, url: "imgs/meme-imgs (square)/2.jpg", keywords: ["dog", "cute"] },
];

var gMeme = {
  selectedImgId: 1,
  selectedLineIdx: 0,
  lines: [
    {
      txt: "HELLO MEME",
      size: 40,
      color: "white",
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
