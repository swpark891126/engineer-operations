/* Local-only Tesseract v6 worker bootstrap. Never log private image or OCR data. */
'use strict';
for (const method of ['log', 'info', 'debug', 'warn', 'error', 'trace']) {
  console[method] = function () {};
}
self.importScripts(new URL('tesseract-worker.min.js', self.location.href).href);
