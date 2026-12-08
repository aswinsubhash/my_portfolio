"use client";

import * as React from "react";

let scrollLockCount = 0;
let prevHtmlOverflowY = "";
let prevBodyOverflow = "";
let inertCount = 0;
const modalStack: HTMLElement[] = [];

function getBackgroundTargets(): HTMLElement[] {
  return [
    document.getElementById("main"),
    document.querySelector<HTMLElement>('body > a[href="#main"]'),
    document.querySelector("body > header"),
    document.querySelector("body > footer"),
  ].filter((el): el is HTMLElement => el !== null);
}

export function isTopModal(container: HTMLElement | null): boolean {
  return Boolean(container && modalStack[modalStack.length - 1] === container);
}

export function useScrollLock(active: boolean) {
  React.useEffect(() => {
    if (!active) return;
    if (scrollLockCount === 0) {
      prevHtmlOverflowY = document.documentElement.style.overflowY;
      prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflowY = "hidden";
      document.body.style.overflow = "hidden";
    }
    scrollLockCount += 1;

    return () => {
      scrollLockCount -= 1;
      if (scrollLockCount === 0) {
        document.documentElement.style.overflowY = prevHtmlOverflowY;
        document.body.style.overflow = prevBodyOverflow;
      }
    };
  }, [active]);
}

export function useModalFocusTrap(
  active: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
) {
  React.useEffect(() => {
    if (!active || !containerRef.current) return;
    const container = containerRef.current;
    if (modalStack.length > 0) modalStack[modalStack.length - 1].inert = true;
    modalStack.push(container);
    inertCount += 1;
    if (inertCount === 1) {
      getBackgroundTargets().forEach((el) => {
        el.inert = true;
      });
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || modalStack[modalStack.length - 1] !== container) return;
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!focusable.length) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      const index = modalStack.lastIndexOf(container);
      if (index !== -1) modalStack.splice(index, 1);
      container.inert = false;
      if (modalStack.length > 0) modalStack[modalStack.length - 1].inert = false;
      inertCount -= 1;
      if (inertCount === 0) {
        getBackgroundTargets().forEach((el) => {
          el.inert = false;
        });
      }
    };
  }, [active, containerRef]);
}

export function useModalOverlay(
  active: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
) {
  useScrollLock(active);
  useModalFocusTrap(active, containerRef);
}
