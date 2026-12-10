/* PowerDeskNameplate: local-only Tesseract.js 6 OCR. No upload or telemetry. */
(function (root) {
  'use strict';
  // Capture at script evaluation, not later: works in a GitHub Pages subdirectory.
  const source = document.currentScript && document.currentScript.src;
  const base = new URL('.', source || document.baseURI);
  const assets = Object.freeze({
    worker: new URL('nameplate-ocr-runtime.js', base).href,
    core: new URL('tesseract-core-lstm.js', base).href,
    lang: base.href.replace(/\/$/, '')
  });
  const LABEL = /\b(?:SERIAL\s*(?:NUMBER|NO\.?|#)|S\s*\/\s*N)\b\.?\s*[:#=]?|(?:일련\s*번호|제조\s*번호)\s*[:#=]?/gi;
  const NEXT_FIELD = /\s+(?=(?:MODEL|TYPE|RATED|POWER|VOLTAGE|CURRENT|FREQUENCY|DATE|MFG|MANUFACTURED|SERIAL|S\s*\/\s*N)\b)|\s+(?=(?:모델|정격|제조일))/i;
  function serialCandidates(text) {
    if (typeof text !== 'string') return [];
    const lines = text.normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g, '').split(/\r?\n/);
    const found = [];
    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      LABEL.lastIndex = 0;
      const labels = Array.from(line.matchAll(LABEL));
      for (let offset = 0; offset < labels.length; offset++) {
        const match = labels[offset];
        const end = offset + 1 < labels.length ? labels[offset + 1].index : line.length;
        let value = line.substring(match.index + match[0].length, end).trim();
        if (!value && index + 1 < lines.length) value = lines[index + 1].trim();
        value = value.split(NEXT_FIELD)[0].trim().replace(/^[:#=]\s*/, '');
        // Require a label-adjacent, single token. Do not guess from arbitrary numbers.
        const token = value.match(/^([A-Z0-9][A-Z0-9._\/-]{2,39})(?:\s|$)/i);
        if (!token) continue;
        const candidate = token[1].replace(/[.,\/-]+$/, '').toUpperCase();
        if (candidate.length < 4 || !/\d/.test(candidate)) continue;
        if (/^(?:MODEL|TYPE|RATED|POWER|DATE|MFG|VOLTAGE|CURRENT|FREQUENCY|NONE|UNKNOWN|N\/A)$/.test(candidate)) continue;
        if (/^(?:19|20)\d{2}$/.test(candidate)) continue;
        if (/^(?:\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|(?:19|20)\d{6})$/.test(candidate)) continue;
        if (/^\d+(?:\.\d+)?(?:KW|MW|KVA|VA|W|V|A|HZ|RPM|HP)$/i.test(candidate)) continue;
        const remainder = value.substring(token[1].length).trim();
        if (remainder && !/^[,;|]+$/.test(remainder)) continue;
        if (!found.includes(candidate)) found.push(candidate);
      }
    }
    return found;
  }
  function parseSerial(text) {
    const candidates = serialCandidates(text);
    // Conflicting labelled values require manual review, never silently pick one.
    return candidates.length === 1 ? candidates[0] : '';
  }
  function error(code, message) {
    const value = new Error(message);
    value.name = code;
    value.code = code;
    return value;
  }
  function abortError() { return error('AbortError', 'Nameplate recognition was cancelled.'); }
  async function recognize(blob, options = {}) {
    const { onProgress, signal } = options;
    const lang = options.lang || 'eng';
    const language = ({ en: 'eng', eng: 'eng', ko: 'eng+kor', kor: 'eng+kor', 'eng+kor': 'eng+kor', 'kor+eng': 'eng+kor' })[lang];
    if (!language) throw error('UnsupportedLanguage', 'Choose English (eng) or English/Korean (eng+kor).');
    if (!(blob instanceof Blob) || !blob.size || (blob.type && !blob.type.startsWith('image/'))) throw error('InvalidImage', 'A readable image Blob is required.');
    if (blob.size > 15 * 1024 * 1024) throw error('ImageTooLarge', 'Photo exceeds the 15 MB limit.');
    if (signal && signal.aborted) throw abortError();
    if (!root.Worker || !root.WebAssembly) throw error('OCRUnavailable', 'This browser cannot run local OCR.');
    // Same-origin static runtime only. No cloud fallback even on failure.
    if (base.origin !== root.location.origin || !/^https?:$/.test(base.protocol)) throw error('OCRUnavailable', 'Serve the OCR modules and assets together from the same HTTP(S) origin.');
    let worker;
    try { worker = new Worker(assets.worker); }
    catch (_) { throw error('OCRUnavailable', 'Local OCR worker could not start. Check the site security policy and assets.'); }
    let closed = false;
    let sequence = 0;
    const pending = new Map();
    const statuses = new Set(['loading tesseract core', 'initializing tesseract', 'loading language traineddata', 'initializing api', 'recognizing text']);
    function stop(reason) {
      if (closed) return;
      closed = true;
      worker.terminate();
      for (const request of pending.values()) request.reject(reason);
      pending.clear();
    }
    const onAbort = () => stop(abortError());
    if (signal) signal.addEventListener('abort', onAbort, { once: true });
    worker.onerror = event => {
      event.preventDefault();
      stop(error('OCRFailed', 'Local OCR failed. Check that all OCR assets are available on this site.'));
    };
    worker.onmessageerror = () => stop(error('OCRFailed', 'Local OCR could not read a worker response.'));
    worker.onmessage = event => {
      const message = event.data || {};
      const request = pending.get(message.jobId);
      if (message.status === 'progress') {
        const data = message.data || {};
        if (typeof onProgress === 'function' && statuses.has(data.status)) {
          try { onProgress({ status: data.status, progress: Math.max(0, Math.min(1, Number(data.progress) || 0)) }); } catch (_) {}
        }
      } else if (request && message.status === 'resolve') {
        pending.delete(message.jobId);
        request.resolve(message.data);
      } else if (request && message.status === 'reject') {
        pending.delete(message.jobId);
        request.reject(error('OCRFailed', 'Local OCR could not process this photo. Try a clearer image or verify the local OCR assets.'));
      }
    };
    function job(action, payload) {
      if (closed || (signal && signal.aborted)) return Promise.reject(abortError());
      const jobId = 'pd-' + (++sequence);
      return new Promise((resolve, reject) => {
        pending.set(jobId, { resolve, reject });
        try { worker.postMessage({ workerId: 'powerdesk-local', jobId, action, payload }); }
        catch (_) { pending.delete(jobId); reject(error('OCRFailed', 'Local OCR worker communication failed.')); }
      });
    }
    // Bound stuck asset loading/recognition. Abort remains immediate during every job.
    const timer = setTimeout(() => stop(error('OCRTimeout', 'Local OCR timed out. Try a smaller or clearer photo.')), 180000);
    try {
      await job('load', { options: { lstmOnly: true, corePath: assets.core, logging: false } });
      await job('loadLanguage', { langs: language, options: { langPath: assets.lang, cacheMethod: 'none', gzip: true, lstmOnly: true } });
      await job('initialize', { langs: language, oem: 1, config: { debug_file: '/dev/null' } });
      await job('setParameters', { params: { tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' } });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (signal && signal.aborted) throw abortError();
      const data = await job('recognize', { image: bytes, options: {}, output: { text: true, debug: false } });
      const text = typeof data.text === 'string' ? data.text : '';
      const candidates = serialCandidates(text);
      return {
        text,
        serial: candidates.length === 1 ? candidates[0] : '',
        candidates,
        confidence: Math.max(0, Math.min(100, Number(data.confidence) || 0))
      };
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onAbort);
      stop(error('OCRClosed', 'Local OCR worker closed.'));
    }
  }
  root.PowerDeskNameplate = Object.freeze({ recognize, parseSerial });
})(window);
