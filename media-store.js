/* PowerDeskMedia: device-local photo preparation and IndexedDB storage. */
(function (root) {
  'use strict';
  const DB_NAME = 'power-desk-media-v1';
  const STORE = 'photos';
  const cloudMode=root.PowerDeskCloud?.enabled===true;
  const MAX_BYTES = (cloudMode?5:15) * 1024 * 1024;
  function fail(code, message, cause) {
    const error = new Error(message);
    error.name = code;
    error.code = code;
    if (cause && cause.name) error.storageErrorName = cause.name;
    return error;
  }
  function storageError(cause) {
    if (cause && cause.name === 'QuotaExceededError') {
      return fail('QuotaExceededError', 'Photo was not saved: device storage quota is full.', cause);
    }
    return fail('MediaStorageError', 'Photo storage is unavailable or the transaction failed. The photo was not saved.', cause);
  }
  function checkId(id) {
    if (typeof id !== 'string' || !id.trim() || id.length > 512) {
      throw fail('InvalidMediaId', 'A nonempty photo ID is required (maximum 512 characters).');
    }
  }
  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!root.indexedDB) {
        reject(fail('MediaStorageUnavailable', 'This browser does not support private local photo storage.'));
        return;
      }
      let settled = false;
      let request;
      const timer = setTimeout(() => finish(null, fail('MediaStorageUnavailable', 'Local photo storage did not open.')), 10000);
      function finish(db, error) {
        if (settled) { if (db) db.close(); return; }
        settled = true;
        clearTimeout(timer);
        if (error) reject(error); else resolve(db);
      }
      try { request = root.indexedDB.open(DB_NAME, 1); }
      catch (error) { finish(null, storageError(error)); return; }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      request.onblocked = () => finish(null, fail('MediaStorageBlocked', 'Photo storage is blocked by another open page.'));
      request.onerror = () => finish(null, storageError(request.error));
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        finish(db, null);
      };
    });
  }
  async function transaction(mode, operation) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      let tx;
      let result;
      let requestError;
      try {
        tx = db.transaction(STORE, mode);
        const request = operation(tx.objectStore(STORE));
        request.onsuccess = () => { result = request.result; };
        request.onerror = () => { requestError = request.error; };
      } catch (error) {
        if (tx) { try { tx.abort(); } catch (_) {} }
        db.close();
        reject(storageError(error));
        return;
      }
      // A successful put request is NOT a committed write. Resolve only here.
      tx.oncomplete = () => { db.close(); resolve(result); };
      tx.onabort = () => { db.close(); reject(storageError(tx.error || requestError)); };
      tx.onerror = () => { requestError = tx.error || requestError; };
    });
  }
  async function prepare(file) {
    if (!(file instanceof Blob) || !file.size) throw fail('InvalidImage', 'Choose a readable image file.');
    if (file.size > MAX_BYTES) throw fail('ImageTooLarge', 'Photo exceeds the ' + (cloudMode?5:15) + ' MB limit.');
    if (file.type && !file.type.startsWith('image/')) throw fail('InvalidImage', 'Choose an image, not a document or video.');
    let image;
    let objectURL;
    let canvas;
    try {
      if (typeof root.createImageBitmap === 'function') {
        try { image = await root.createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (_) {}
      }
      if (!image) {
        objectURL = URL.createObjectURL(file);
        image = new Image();
        image.src = objectURL;
        await new Promise((resolve, reject) => {
          if (image.complete) { image.naturalWidth ? resolve() : reject(new Error('decode')); return; }
          image.onload = resolve;
          image.onerror = () => reject(new Error('decode'));
        });
      }
      const sourceWidth = image.naturalWidth || image.width;
      const sourceHeight = image.naturalHeight || image.height;
      if (!sourceWidth || !sourceHeight || sourceWidth * sourceHeight > 60000000) {
        throw fail('ImageDimensionsUnsupported', 'Photo is unreadable or exceeds the 60 megapixel safety limit.');
      }
      const scale = Math.min(1, 2000 / Math.max(sourceWidth, sourceHeight));
      const width = Math.max(1, Math.round(sourceWidth * scale));
      const height = Math.max(1, Math.round(sourceHeight * scale));
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) throw fail('ImagePreparationUnavailable', 'This browser cannot prepare photos.');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, width, height);
      const blob = await new Promise((resolve, reject) => canvas.toBlob(value => {
        if (value && value.size && value.type === 'image/jpeg') resolve(value);
        else reject(fail('ImageEncodingFailed', 'The browser could not create a JPEG photo.'));
      }, 'image/jpeg', 0.92));
      // Canvas re-encoding removes the original EXIF/GPS metadata.
      return { blob, width, height, mimeType: 'image/jpeg', capturedAt: new Date().toISOString() };
    } catch (error) {
      if (error && error.code) throw error;
      throw fail('UnreadableImage', 'Photo could not be read. Try a JPEG, PNG, or another browser-supported image.');
    } finally {
      if (image && typeof image.close === 'function') image.close();
      if (objectURL) URL.revokeObjectURL(objectURL);
      if (canvas) { canvas.width = 0; canvas.height = 0; }
    }
  }
  async function save(id, blob, metadata = {}) {
    checkId(id);
    if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith('image/')) {
      throw fail('InvalidImage', 'A nonempty image Blob is required.');
    }
    if (blob.size > MAX_BYTES) throw fail('ImageTooLarge', 'Photo exceeds the ' + (cloudMode?5:15) + ' MB limit.');
    if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) throw fail('InvalidMetadata', 'Photo metadata must be an object.');
    if(cloudMode){if(!['image/jpeg','image/png','image/webp'].includes(blob.type))throw fail('InvalidImage','JPEG, PNG, WebP 사진만 저장할 수 있습니다.');if(!metadata.personId||!metadata.slotId)throw fail('InvalidMetadata','사진을 저장할 본인과 일정 번호가 필요합니다.');const url='/api/media/'+encodeURIComponent(id)+'?personId='+encodeURIComponent(metadata.personId)+'&slotId='+encodeURIComponent(metadata.slotId);const response=await root.PowerDeskCloud.request(url,{method:'PUT',headers:{'Content-Type':blob.type},body:blob});return await response.json();}
    const record = { ...metadata, id, blob };
    await transaction('readwrite', store => store.put(record));
  }
  async function get(id) {
    checkId(id);
    if(cloudMode){const response=await root.PowerDeskCloud.request('/api/media/'+encodeURIComponent(id));return {id,blob:await response.blob()};}
    const record = await transaction('readonly', store => store.get(id));
    return record || null;
  }
  async function remove(id) {
    checkId(id);
    if(cloudMode){await root.PowerDeskCloud.request('/api/media/'+encodeURIComponent(id),{method:'DELETE'});return;}
    await transaction('readwrite', store => store.delete(id));
  }
  root.PowerDeskMedia = Object.freeze({ prepare, save, get, remove });
})(window);
