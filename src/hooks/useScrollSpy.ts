import { useEffect, useState } from "react";

interface NavigationLock {
  id: string | null;
  targetScrollY: number;
  bestDistance: number;
  settledScrollY: number | null;
}

const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

function parseHashId(hash: string, sectionIds: readonly string[]): string | null {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  return sectionIds.includes(raw) ? raw : null;
}

function isManagedHash(hash: string, sectionIds: readonly string[]): boolean {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  return raw === "top" || sectionIds.includes(raw);
}

function resolveTargetScrollY(targetId: string | null): number {
  if (targetId === null) {
    return 0;
  }
  const element = document.getElementById(targetId);
  if (element === null) {
    return window.scrollY;
  }
  const scrollPaddingTop = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const rawTarget = Math.max(0, window.scrollY + element.getBoundingClientRect().top - scrollPaddingTop);
  return Math.min(maxScroll, rawTarget);
}

function computeActiveSection(sectionIds: readonly string[]): string | null {
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  if (scrollY > 0 && viewportHeight + scrollY >= documentHeight - 24) {
    return sectionIds[sectionIds.length - 1] ?? null;
  }

  const activationLine = Math.min(220, Math.round(viewportHeight * 0.3));
  let current: string | null = null;

  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (element !== null && element.getBoundingClientRect().top <= activationLine) {
      current = id;
    }
  }

  return current;
}

function syncUrlHash(activeId: string | null, sectionIds: readonly string[]): void {
  const baseUrl = `${window.location.pathname}${window.location.search}`;
  const currentHash = window.location.hash;

  if (activeId === null) {
    if (currentHash !== "" && isManagedHash(currentHash, sectionIds)) {
      window.history.replaceState(null, "", baseUrl);
    }
    return;
  }

  const targetHash = `#${activeId}`;
  if (currentHash !== targetHash) {
    window.history.replaceState(null, "", `${baseUrl}${targetHash}`);
  }
}

export function useScrollSpy(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(() =>
    parseHashId(window.location.hash, sectionIds),
  );

  useEffect(() => {
    let frameId: number | null = null;
    let settleTimerId: number | null = null;
    let maxLockTimerId: number | null = null;
    let lock: NavigationLock | null = null;

    const clearLockTimers = () => {
      if (settleTimerId !== null) {
        window.clearTimeout(settleTimerId);
        settleTimerId = null;
      }
      if (maxLockTimerId !== null) {
        window.clearTimeout(maxLockTimerId);
        maxLockTimerId = null;
      }
    };

    const cancelLock = () => {
      clearLockTimers();
      lock = null;
    };

    const settleLock = () => {
      clearLockTimers();
      if (lock !== null) {
        lock = { ...lock, settledScrollY: window.scrollY };
      }
    };

    const startLock = (targetId: string | null) => {
      clearLockTimers();
      const targetScrollY = resolveTargetScrollY(targetId);
      const initialDistance = Math.abs(window.scrollY - targetScrollY);
      lock = {
        id: targetId,
        targetScrollY,
        bestDistance: initialDistance,
        settledScrollY: initialDistance <= 4 ? window.scrollY : null,
      };
      setActiveId(targetId);
      if (initialDistance > 4) {
        settleTimerId = window.setTimeout(settleLock, 180);
        maxLockTimerId = window.setTimeout(settleLock, 1500);
      }
    };

    const evaluate = () => {
      frameId = null;

      if (lock !== null) {
        if (lock.settledScrollY === null) {
          const distance = Math.abs(window.scrollY - lock.targetScrollY);
          if (distance > lock.bestDistance + 8) {
            cancelLock();
          } else {
            lock.bestDistance = Math.min(lock.bestDistance, distance);
            if (distance <= 4) {
              settleLock();
              return;
            }
            if (settleTimerId !== null) {
              window.clearTimeout(settleTimerId);
            }
            settleTimerId = window.setTimeout(settleLock, 180);
            return;
          }
        } else if (Math.abs(window.scrollY - lock.settledScrollY) <= 8) {
          return;
        } else {
          cancelLock();
        }
      }

      const nextId = computeActiveSection(sectionIds);
      setActiveId(nextId);
      syncUrlHash(nextId, sectionIds);
    };

    const scheduleEvaluate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(evaluate);
      }
    };

    const handleUserKeyDown = (event: KeyboardEvent) => {
      if (lock !== null && scrollKeys.has(event.key)) {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
          return;
        }
        cancelLock();
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (href === null || href.length <= 1) {
        return;
      }

      if (href === "#top") {
        event.preventDefault();
        const baseUrl = `${window.location.pathname}${window.location.search}`;
        if (window.location.hash !== "") {
          window.history.pushState(null, "", baseUrl);
        }
        startLock(null);
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
        return;
      }

      const sectionId = parseHashId(href, sectionIds);
      if (sectionId !== null) {
        startLock(sectionId);
      }
    };

    const handlePopOrHash = () => {
      const targetId = parseHashId(window.location.hash, sectionIds);
      if (targetId !== null) {
        startLock(targetId);
        return;
      }
      if (window.location.hash === "" || window.location.hash === "#top") {
        startLock(null);
      }
    };

    const initialHashId = parseHashId(window.location.hash, sectionIds);
    if (initialHashId !== null) {
      startLock(initialHashId);
    } else {
      evaluate();
    }

    const resizeObserver = new ResizeObserver(scheduleEvaluate);
    resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    window.addEventListener("wheel", cancelLock, { passive: true });
    window.addEventListener("touchmove", cancelLock, { passive: true });
    window.addEventListener("keydown", handleUserKeyDown);
    window.addEventListener("hashchange", handlePopOrHash);
    window.addEventListener("popstate", handlePopOrHash);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      clearLockTimers();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      window.removeEventListener("wheel", cancelLock);
      window.removeEventListener("touchmove", cancelLock);
      window.removeEventListener("keydown", handleUserKeyDown);
      window.removeEventListener("hashchange", handlePopOrHash);
      window.removeEventListener("popstate", handlePopOrHash);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [sectionIds]);

  return activeId;
}
