/**
 * Select a page’s main entry without guessing from document order or
 * descending into feeds. Keep the whole document if the match is ambiguous.
 * @param {Mf2} mf2 - MF2 document
 * @param {string} [pageUrl] - URL of the page containing the microformats
 * @returns {Mf2} MF2 document with the matching entry or all original items
 */
export const selectMainEntry = (mf2, pageUrl) => {
  if (!pageUrl || !mf2.items || mf2.items.length < 2) {
    return mf2;
  }

  const page = URL.parse(pageUrl);
  if (!page || !["http:", "https:"].includes(page.protocol)) {
    return mf2;
  }

  const matches = mf2.items.filter((item) => {
    if (!item.type?.includes("h-entry")) {
      return false;
    }

    const url = item.properties?.url;
    const urls = Array.isArray(url) ? url : [url];
    return urls.some(
      (value) =>
        typeof value === "string" &&
        value.trim() !== "" &&
        URL.parse(value, page)?.href === page.href,
    );
  });

  return matches.length === 1 ? { ...mf2, items: matches } : mf2;
};

/**
 * @import { Mf2 } from "./types.js"
 */
