"use strict";

(() => {
  const databaseName = "birthday-private-photos";
  const storeName = "saved-photos";
  const maxPhotoSize = 15 * 1024 * 1024;
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/bmp"]);
  const input = document.querySelector("#personal-photo-input");
  const form = document.querySelector("#photo-save-form");
  const preview = document.querySelector("#photo-pending-image");
  const nameInput = document.querySelector("#photo-name");
  const status = document.querySelector("#photo-save-status");
  const grid = document.querySelector("#saved-photo-grid");
  const emptyMessage = document.querySelector("#empty-photo-album");
  const count = document.querySelector("#saved-photo-count");
  const pasteTarget = document.querySelector("#photo-paste-target");
  let database;
  let pendingPhoto = null;
  let pendingName = "";
  let pendingPreviewUrl = "";
  const savedPhotoUrls = new Map();

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("This browser does not support private photo storage."));
        return;
      }
      const request = indexedDB.open(databaseName, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
        }
      };
      request.onsuccess = () => {
        database = request.result;
        database.onversionchange = () => database.close();
        resolve(database);
      };
      request.onerror = () => reject(request.error || new Error("The private photo album could not be opened."));
      request.onblocked = () => {
        setStatus("Close another open copy of this photo page, then reload to open your album.", true);
      };
    });
  }

  function transact(mode, operation) {
    return new Promise((resolve, reject) => {
      let result;
      let failure;
      let transaction;
      try {
        transaction = database.transaction(storeName, mode);
        const request = operation(transaction.objectStore(storeName));
        request.onsuccess = () => { result = request.result; };
        request.onerror = () => { failure = request.error || new Error("The photo operation failed."); };
        transaction.oncomplete = () => failure ? reject(failure) : resolve(result);
        transaction.onerror = () => reject(transaction.error || failure || new Error("The photo operation failed."));
        transaction.onabort = () => reject(transaction.error || failure || new Error("The photo operation was cancelled."));
      } catch (error) {
        reject(error);
      }
    });
  }

  function clearPending() {
    pendingPhoto = null;
    pendingName = "";
    form.hidden = true;
    input.value = "";
    preview.removeAttribute("src");
    nameInput.value = "";
    if (pendingPreviewUrl) URL.revokeObjectURL(pendingPreviewUrl);
    pendingPreviewUrl = "";
  }

  function selectPhoto(file, defaultName) {
    if (!file || !allowedTypes.has(file.type)) {
      setStatus("Choose a JPG, PNG, WEBP, GIF, AVIF, or BMP image.", true);
      return;
    }
    if (file.size > maxPhotoSize) {
      setStatus("That image is larger than 15 MB. Choose a smaller photo.", true);
      return;
    }
    if (pendingPreviewUrl) URL.revokeObjectURL(pendingPreviewUrl);
    pendingPhoto = file;
    pendingName = defaultName || file.name || "Pasted photo";
    pendingPreviewUrl = URL.createObjectURL(file);
    preview.src = pendingPreviewUrl;
    nameInput.value = pendingName.replace(/\.[^.]+$/, "");
    form.hidden = false;
    setStatus("Photo ready. Add a name if you like, then save it to your album.");
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
    nameInput.focus({ preventScroll: true });
  }

  async function loadPhotos() {
    const photos = await transact("readonly", store => store.getAll());
    for (const [id, objectUrl] of savedPhotoUrls) {
      URL.revokeObjectURL(objectUrl);
      savedPhotoUrls.delete(id);
    }
    grid.replaceChildren();
    photos.sort((first, second) => second.createdAt - first.createdAt);
    emptyMessage.hidden = photos.length > 0;
    count.textContent = `${photos.length} ${photos.length === 1 ? "PHOTO" : "PHOTOS"}`;

    photos.forEach(photo => {
      const card = document.createElement("article");
      card.className = "saved-photo-card";
      const image = document.createElement("img");
      const objectUrl = URL.createObjectURL(photo.blob);
      savedPhotoUrls.set(photo.id, objectUrl);
      image.src = objectUrl;
      image.alt = photo.name;
      image.loading = "lazy";
      const copy = document.createElement("div");
      copy.className = "saved-photo-card-copy";
      const heading = document.createElement("h3");
      heading.textContent = photo.name;
      const date = document.createElement("time");
      date.dateTime = new Date(photo.createdAt).toISOString();
      date.textContent = new Date(photo.createdAt).toLocaleString();
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "saved-photo-remove";
      remove.textContent = "REMOVE PHOTO";
      remove.setAttribute("aria-label", `Remove ${photo.name}`);
      remove.addEventListener("click", async () => {
        if (!window.confirm(`Remove "${photo.name}" from this browser's saved album?`)) return;
        try {
          await transact("readwrite", store => store.delete(photo.id));
        } catch (error) {
          console.error("Unable to remove the saved photo.", error);
          setStatus("The photo could not be removed. Please try again.", true);
          return;
        }
        setStatus("Photo removed from this browser.");
        try {
          await loadPhotos();
        } catch (error) {
          console.error("Unable to refresh the photo album after removal.", error);
          setStatus("The photo was removed, but the album could not refresh. Reload the page to update it.", true);
        }
      });
      copy.append(heading, date, remove);
      card.append(image, copy);
      grid.append(card);
    });
  }

  input.addEventListener("change", () => {
    if (input.files?.[0]) selectPhoto(input.files[0]);
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!pendingPhoto) {
      setStatus("Choose or paste a photo before saving it.", true);
      return;
    }
    const name = nameInput.value.trim() || pendingName || "Favorite photo";
    const saveButton = form.querySelector("[type='submit']");
    saveButton.disabled = true;
    try {
      await transact("readwrite", store => store.add({
        name,
        blob: pendingPhoto,
        createdAt: Date.now()
      }));
    } catch (error) {
      console.error("Unable to save the personal photo.", error);
      setStatus("The photo could not be saved. Browser storage may be full or unavailable.", true);
      saveButton.disabled = false;
      return;
    }
    clearPending();
    setStatus("Your photo is saved in this browser on this device. ♡");
    try {
      await loadPhotos();
    } catch (error) {
      console.error("Unable to refresh the photo album after saving.", error);
      setStatus("Your photo was saved, but the album could not refresh. Reload the page to view it.", true);
    }
    saveButton.disabled = false;
  });

  document.querySelector("#photo-cancel").addEventListener("click", () => {
    clearPending();
    setStatus("Photo selection cancelled.");
  });

  document.addEventListener("paste", event => {
    const imageFile = Array.from(event.clipboardData?.items || [])
      .find(item => allowedTypes.has(item.type))?.getAsFile();
    if (!imageFile) return;
    event.preventDefault();
    selectPhoto(imageFile, "Pasted photo");
  });

  pasteTarget.addEventListener("dragover", event => {
    event.preventDefault();
    pasteTarget.classList.add("is-paste-target");
  });
  pasteTarget.addEventListener("dragleave", () => pasteTarget.classList.remove("is-paste-target"));
  pasteTarget.addEventListener("drop", event => {
    event.preventDefault();
    pasteTarget.classList.remove("is-paste-target");
    const file = Array.from(event.dataTransfer?.files || []).find(item => allowedTypes.has(item.type));
    if (file) selectPhoto(file);
    else setStatus("Drop an image file here, or choose a photo from your device.", true);
  });

  openDatabase()
    .then(loadPhotos)
    .catch(error => {
      console.error("Unable to open the saved photo album.", error);
      setStatus("Private photo saving is unavailable in this browser or page context.", true);
    });
})();
