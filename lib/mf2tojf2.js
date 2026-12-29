import { fetchReferences } from "./fetch-references.js";
import { flattenMf2 } from "./flatten-items.js";
import { selectMainEntry } from "./select-main-entry.js";

/**
 * Convert Microformats2 (MF2) to JF2
 * @param {Mf2} mf2 - MF2
 * @param {object} [options] - Options
 * @param {string} [options.pageUrl] - Page URL to match against top-level entries
 * @returns {Jf2Document} JF2
 */
export const mf2tojf2 = (mf2, { pageUrl } = {}) =>
  flattenMf2(selectMainEntry(mf2, pageUrl));

/**
 * Convert Microformats2 (MF2) to JF2 with references
 * @see {@link https://jf2.spec.indieweb.org/#using-references}
 * @param {Mf2} mf2 - MF2
 * @param {object} [options] - Options
 * @param {string} [options.pageUrl] - Page URL to match against top-level entries
 * @returns {Promise<Jf2Document>} JF2 with references
 */
export const mf2tojf2referenced = async (mf2, options) => {
  const jf2 = mf2tojf2(mf2, options);
  return fetchReferences(jf2);
};

/**
 * @import { Jf2Document, Mf2 } from "./types.js"
 */
