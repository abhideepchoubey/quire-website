export type OS = "mac" | "windows" | "linux";

export const OS_NAMES: Record<OS, string> = { mac: "Mac", windows: "Windows", linux: "Linux" };

// Runs before the page is drawn, so the right name is there from the start.
// Phones and tablets get none.
export const detectOS = `(function () {
  var ua = navigator.userAgent;
  if (/Android|iPhone|iPad/.test(ua)) return;
  var os = /Mac/.test(ua) ? "mac" : /Win/.test(ua) ? "windows" : /Linux|X11|CrOS/.test(ua) ? "linux" : "";
  if (os) document.documentElement.dataset.os = os;
})()`;
