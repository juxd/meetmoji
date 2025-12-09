(() => {
  if (window.__meetMojiInitialized) {
    return;
  }
  window.__meetMojiInitialized = true;
  console.debug('[MeetMoji] Initialized.');

  const EMOJI_MAP = {
    hello: '👋',
    hi: '👋',
    thanks: '🙏',
    thank: '🙏',
    love: '❤️',
    fire: '🔥',
    idea: '💡',
    yes: '✅',
    no: '❌',
    question: '❓',
    wow: '😮',
    happy: '😊',
    sad: '😢',
    laugh: '😂',
    lol: '😂',
    cool: '😎',
    party: '🎉',
    good: '👍',
    great: '🌟'
  };

  const state = {
    overlayEl: null,
    lastCaptionText: '',
    scanIntervalId: null
  };

  const OVERLAY_ID = 'meetmoji-overlay';

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function translateToEmojis(text) {
    if (!text) {
      return '';
    }
    return Object.entries(EMOJI_MAP).reduce((result, [word, emoji]) => {
      const pattern = new RegExp(`\\b${escapeRegExp(word)}\\b`, 'gi');
      return result.replace(pattern, () => emoji);
    }, text);
  }

  function ensureOverlay(target) {
    if (!target) {
      return null;
    }

    if (state.overlayEl && state.overlayEl.isConnected) {
      return state.overlayEl;
    }

    const overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.setAttribute('data-meetmoji-overlay', 'true');
    overlay.style.padding = '8px 12px';
    overlay.style.marginBottom = '4px';
    overlay.style.background = 'rgba(32, 33, 36, 0.85)';
    overlay.style.color = '#fff';
    overlay.style.fontSize = '1.1rem';
    overlay.style.fontWeight = '500';
    overlay.style.borderRadius = '12px';
    overlay.style.textAlign = 'center';
    overlay.style.pointerEvents = 'none';
    overlay.style.fontFamily = 'Google Sans, Roboto, Arial, sans-serif';
    overlay.style.textShadow = '0 1px 2px rgba(0,0,0,0.4)';

    const parent = target.parentElement || target;
    parent.insertBefore(overlay, target);
    state.overlayEl = overlay;

    return overlay;
  }

  function cleanupOverlay() {
    if (state.overlayEl?.isConnected) {
      state.overlayEl.remove();
    }
    state.overlayEl = null;
  }

  function updateOverlay(text, target) {
    if (!text || !target) {
      if (state.overlayEl) {
        state.overlayEl.textContent = '';
        state.overlayEl.style.display = 'none';
      }
      return;
    }

    const translated = translateToEmojis(text);
    const overlay = ensureOverlay(target);
    if (!overlay) {
      return;
    }
    overlay.style.display = 'block';
    overlay.textContent = translated;
  }

  function getCaptionText(el) {
    if (!el) {
      return '';
    }
    return el.innerText?.trim() ?? '';
  }

  function logCaptionSubtrees() {
    const roots = document.querySelectorAll('[aria-label="Captions"], [aria-label="Caption"]');
    if (!roots.length) {
      console.debug('[MeetMoji] No aria-label="Caption(s)" elements present.');
      return;
    }
    roots.forEach((root, index) => {
      const snapshot = root.cloneNode(true);
      console.debug(`[MeetMoji] Caption subtree #${index + 1}:`, snapshot);
    });
  }

  function getFirstDivChild(node) {
    if (!node) {
      return null;
    }
    let child = node.firstElementChild;
    while (child) {
      if (child.tagName === 'DIV') {
        return child;
      }
      child = child.nextElementSibling;
    }
    return null;
  }

  function locateCaptionsRoot() {
    return document.querySelector('[aria-label="Captions"], [aria-label="Caption"]');
  }

  function logCaptionText(text) {
    if (!text || text === state.lastCaptionText) {
      return;
    }
    state.lastCaptionText = text;
    console.log('[MeetMoji] Caption:', text);
  }

  function bootstrap() {
    state.scanIntervalId = window.setInterval(() => {
      console.debug('[MeetMoji] Captions subtree snapshot:');
      logCaptionSubtrees();
      const captionsRoot = locateCaptionsRoot();
      if (!captionsRoot) {
        console.debug('[MeetMoji] Caption root not found this tick.');
        updateOverlay('', null);
        return;
      }
      console.debug('[MeetMoji] Caption root:', captionsRoot);
      const firstChild = getFirstDivChild(captionsRoot);
      if (!firstChild) {
        console.debug('[MeetMoji] Caption first child missing.');
        updateOverlay('', captionsRoot);
        return;
      }
      const secondChild = getFirstDivChild(firstChild)?.nextElementSibling || null;
      if (secondChild) {
        console.debug('[MeetMoji] Candidate caption element:', secondChild);
      } else {
        console.debug('[MeetMoji] Candidate caption element missing this tick.');
      }
      const text = getCaptionText(secondChild);
      logCaptionText(text);
      updateOverlay(text, captionsRoot);
    }, 1000);

    window.addEventListener('unload', () => {
      if (state.scanIntervalId) {
        window.clearInterval(state.scanIntervalId);
        state.scanIntervalId = null;
      }
      cleanupOverlay();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
