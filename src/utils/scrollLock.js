let lockCount = 0;
let lockedScrollY = 0;
let lastTouchY = 0;

const SCROLL_KEYS = new Set([
  ' ',
  'Spacebar',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'ArrowUp',
  'ArrowDown',
]);

/**
 * Cari elemen scrollable terdekat di dalam modal ([role="dialog"]).
 * Mengembalikan elemen tersebut bila area di dalam modal memang bisa di-scroll.
 */
function findScrollableInDialog(target) {
  let node = target instanceof Element ? target : target?.parentElement;
  while (node && node !== document.body) {
    if (node.getAttribute?.('role') === 'dialog') return null;
    const style = window.getComputedStyle(node);
    const canScrollY =
      (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight + 1;
    if (canScrollY && node.closest?.('[role="dialog"]')) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function handleWheel(e) {
  const scrollable = findScrollableInDialog(e.target);
  if (!scrollable) {
    e.preventDefault();
    return;
  }

  // Cegah scroll chaining ke halaman belakang saat mencapai ujung atas/bawah modal
  const atTop = scrollable.scrollTop <= 0 && e.deltaY < 0;
  const atBottom =
    scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1 && e.deltaY > 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}

function handleTouchStart(e) {
  if (e.touches.length === 1) {
    lastTouchY = e.touches[0].clientY;
  }
}

function handleTouchMove(e) {
  if (e.touches.length !== 1) return;
  const scrollable = findScrollableInDialog(e.target);
  if (!scrollable) {
    e.preventDefault();
    return;
  }

  const currentY = e.touches[0].clientY;
  const deltaY = lastTouchY - currentY;
  lastTouchY = currentY;

  const atTop = scrollable.scrollTop <= 0 && deltaY < 0;
  const atBottom =
    scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1 && deltaY > 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}

function handleKeyDown(e) {
  if (!SCROLL_KEYS.has(e.key)) return;
  const tag = e.target?.tagName?.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
    return;
  }
  if (!findScrollableInDialog(e.target)) {
    e.preventDefault();
  }
}

function handleWindowScroll() {
  if (Math.abs(window.scrollY - lockedScrollY) > 0.5) {
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
  }
}

function attachListeners() {
  lockedScrollY = window.scrollY;
  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('touchstart', handleTouchStart, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: false });
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('scroll', handleWindowScroll, { passive: true });
}

function detachListeners() {
  window.removeEventListener('wheel', handleWheel);
  window.removeEventListener('touchstart', handleTouchStart);
  window.removeEventListener('touchmove', handleTouchMove);
  window.removeEventListener('keydown', handleKeyDown);
  window.removeEventListener('scroll', handleWindowScroll);
}

/**
 * Mengunci scroll halaman di belakang modal TANPA mengubah CSS overflow ataupun padding-right.
 * Karena lebar viewport & scrollbar (html { overflow-y: scroll }) tidak pernah berubah,
 * Navbar, konten, dan background fixed dijamin 0px layout shift di Windows desktop.
 */
export function lockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (lockCount === 0) {
    attachListeners();
  }
  lockCount += 1;
}

export function unlockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (lockCount <= 0) return;
  lockCount -= 1;
  if (lockCount === 0) {
    detachListeners();
  }
}

export function resetBodyScrollLock() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (lockCount > 0) {
    lockCount = 0;
    detachListeners();
  }
}
