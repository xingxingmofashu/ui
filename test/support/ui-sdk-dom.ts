// Minimal jsdom shims for UI SDK popups, animations, and style insertion.
// Imported only by tests that mount popup components so v1 Base UI tests keep
// their original environment.

if (
  typeof Element !== "undefined" &&
  typeof Element.prototype.getAnimations !== "function"
) {
  Object.defineProperty(Element.prototype, "getAnimations", {
    configurable: true,
    value: () => [],
  });
}

if (
  typeof performance !== "undefined" &&
  typeof performance.getEntriesByType !== "function"
) {
  Object.defineProperty(performance, "getEntriesByType", {
    configurable: true,
    value: () => [],
  });
}

if (typeof HTMLElement !== "undefined") {
  if (!HTMLElement.prototype.showPopover) {
    Object.defineProperty(HTMLElement.prototype, "showPopover", {
      configurable: true,
      value: () => {},
    });
  }

  if (!HTMLElement.prototype.hidePopover) {
    Object.defineProperty(HTMLElement.prototype, "hidePopover", {
      configurable: true,
      value: () => {},
    });
  }
}

if (
  typeof document !== "undefined" &&
  !document.querySelector("style[data-ui-sdk-test]")
) {
  const style = document.createElement("style");
  style.dataset.uiSdkTest = "";
  style.textContent = "[popover] { display: block !important }";
  document.head.append(style);
}
