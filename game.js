"use strict";

(() => {
const puzzleSize = 4;
const pieceCount = puzzleSize * puzzleSize;
const puzzlePhoto = new URL("assets/photos/puzzle.png", document.baseURI).href;
const puzzleVideo = new URL("p2-video.html", document.baseURI).href;
const board = document.querySelector("#puzzle-board");
const tray = document.querySelector("#puzzle-tray");
const progress = document.querySelector("#puzzle-progress");
const status = document.querySelector("#puzzle-status");
const reward = document.querySelector("#puzzle-reward");
const qrContainer = document.querySelector("#puzzle-qr");
const rewardTitle = document.querySelector("#puzzle-reward-title");
const qrHelp = document.querySelector("#qr-help");
const slots = Array(pieceCount).fill(null);
let loosePieces = [];
let selectedPiece = null;
let suppressClick = false;
let puzzleSolved = false;

function piecePosition(pieceIndex) {
  const row = Math.floor(pieceIndex / puzzleSize);
  const column = pieceIndex % puzzleSize;
  const offset = 100 / (puzzleSize - 1);
  return `${column * offset}% ${row * offset}%`;
}

function makePhotoPiece(pieceIndex, className) {
  const piece = document.createElement("button");
  piece.type = "button";
  piece.className = className;
  piece.style.backgroundImage = `url("${puzzlePhoto}")`;
  piece.style.backgroundPosition = piecePosition(pieceIndex);
  return piece;
}

function updateProgress() {
  const placed = slots.filter(piece => piece !== null).length;
  progress.textContent = `${placed} of ${pieceCount} pieces placed`;
}

function renderBoard() {
  board.replaceChildren();
  slots.forEach((pieceIndex, slotIndex) => {
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "puzzle-slot";
    slot.setAttribute("aria-label", `Row ${Math.floor(slotIndex / puzzleSize) + 1}, column ${slotIndex % puzzleSize + 1}, empty`);
    slot.addEventListener("click", () => {
      if (puzzleSolved) return;
      if (slots[slotIndex] !== null) {
        loosePieces.push(slots[slotIndex]);
        slots[slotIndex] = null;
        selectedPiece = null;
        render();
        status.textContent = "Piece returned. Choose a piece and place it in the photo.";
      } else if (selectedPiece !== null) {
        placePiece(selectedPiece, slotIndex);
      } else {
        status.textContent = "Choose a loose piece first, then choose its square.";
      }
    });
    slot.addEventListener("dragover", event => {
      if (!puzzleSolved) event.preventDefault();
    });
    slot.addEventListener("drop", event => {
      event.preventDefault();
      if (puzzleSolved) return;
      const pieceIndex = Number(event.dataTransfer.getData("text/plain"));
      if (Number.isInteger(pieceIndex) && loosePieces.includes(pieceIndex)) placePiece(pieceIndex, slotIndex);
    });
    if (pieceIndex !== null) {
      slot.classList.add("is-filled");
      slot.style.backgroundImage = `url("${puzzlePhoto}")`;
      slot.style.backgroundPosition = piecePosition(pieceIndex);
      slot.setAttribute("aria-label", `Row ${Math.floor(slotIndex / puzzleSize) + 1}, column ${slotIndex % puzzleSize + 1}, piece placed. Activate to return it.`);
      if (pieceIndex === slotIndex) slot.classList.add("is-correct");
    }
    board.append(slot);
  });
}

function renderTray() {
  tray.replaceChildren();
  loosePieces.forEach(pieceIndex => {
    const piece = makePhotoPiece(pieceIndex, "puzzle-piece");
    piece.setAttribute("aria-label", `Puzzle piece ${pieceIndex + 1} of ${pieceCount}`);
    piece.setAttribute("aria-pressed", String(selectedPiece === pieceIndex));
    piece.draggable = !puzzleSolved;
    if (selectedPiece === pieceIndex) piece.classList.add("is-selected");
    piece.addEventListener("click", () => {
      if (suppressClick || puzzleSolved) return;
      selectedPiece = selectedPiece === pieceIndex ? null : pieceIndex;
      renderTray();
      status.textContent = selectedPiece === null
        ? "Piece unselected."
        : "Piece selected. Tap its matching empty square, or drag it there.";
    });
    piece.addEventListener("dragstart", event => {
      suppressClick = true;
      event.dataTransfer.setData("text/plain", String(pieceIndex));
      event.dataTransfer.effectAllowed = "move";
      piece.classList.add("is-dragging");
    });
    piece.addEventListener("dragend", () => {
      piece.classList.remove("is-dragging");
      window.setTimeout(() => { suppressClick = false; }, 0);
    });
    tray.append(piece);
  });
}

function render() {
  renderBoard();
  renderTray();
  updateProgress();
}

function placePiece(pieceIndex, slotIndex) {
  if (slots[slotIndex] !== null || !loosePieces.includes(pieceIndex)) return;
  slots[slotIndex] = pieceIndex;
  loosePieces = loosePieces.filter(piece => piece !== pieceIndex);
  selectedPiece = null;
  render();
  const placedCorrectly = pieceIndex === slotIndex;
  status.textContent = placedCorrectly
    ? "Nice fit! Keep going."
    : "Piece placed. You can tap it on the board to try another spot.";
  if (slots.every((piece, index) => piece === index)) finishPuzzle();
}

function shufflePieces() {
  for (let index = loosePieces.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [loosePieces[index], loosePieces[otherIndex]] = [loosePieces[otherIndex], loosePieces[index]];
  }
}

function startPuzzle() {
  slots.fill(null);
  loosePieces = Array.from({ length: pieceCount }, (_, index) => index);
  shufflePieces();
  selectedPiece = null;
  puzzleSolved = false;
  reward.hidden = true;
  board.classList.remove("is-solved");
  status.textContent = "Choose a piece to begin.";
  render();
}

function showVideoQr() {
  qrContainer.replaceChildren();
  if (location.protocol === "file:") {
    qrHelp.textContent = "Phone scanning only works after publishing this site over HTTPS. The local file preview can't be opened on your phone.";
    return;
  }
  if (typeof QRCode === "undefined") {
    qrHelp.textContent = "The QR generator could not load. Check your internet connection and try again.";
    console.error("The QR code library did not load.");
    return;
  }
  try {
    new QRCode(qrContainer, {
      text: puzzleVideo,
      width: 200,
      height: 200,
      colorDark: "#18394d",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
    qrHelp.textContent = "Scan with your phone to open the birthday surprise video.";
  } catch (error) {
    console.error("Unable to create the birthday video QR code.", error);
    qrHelp.textContent = "The QR code could not be created. Please try again.";
  }
}

function finishPuzzle() {
  puzzleSolved = true;
  selectedPiece = null;
  board.classList.add("is-solved");
  render();
  status.textContent = "Puzzle complete! Your video surprise is ready.";
  reward.hidden = false;
  showVideoQr();
  rewardTitle.focus({ preventScroll: true });
  reward.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
}

document.querySelector("#puzzle-shuffle").addEventListener("click", startPuzzle);
startPuzzle();

const puzzleImage = new Image();
puzzleImage.addEventListener("error", () => {
  status.textContent = "The puzzle image could not be loaded. Check that assets/photos/puzzle.png is available.";
  document.querySelector("#puzzle-shuffle").disabled = true;
  console.error(`Unable to load puzzle photo: ${puzzlePhoto}`);
}, { once: true });
puzzleImage.src = puzzlePhoto;
})();
