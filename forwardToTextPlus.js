/**
 * TextPlus Mirror — OrgSuite / Sophie Cunningham Unified
 * Non-blocking secondary channel
 * Clean number from Firebase secret TEXTPLUS_NUMBER (format: 1XXXXXXXXXX)
 *
 * Linked account: pointgoddesscc@gmail.com
 */

/**
 * Fire-and-forget mirror so primary WhatsApp (+1 512 562 4400) never waits.
 * @param {string} message - Reply text to mirror
 * @param {string} source - Origin label (e.g. "Sophie Cunningham Unified / WhatsApp")
 * @param {() => string} getNumber - Function that returns the clean TextPlus number
 */
export async function forwardToTextPlus(message, source = "Sophie Cunningham Unified", getNumber) {
  // Never await this in the main request path
  setImmediate(async () => {
    try {
      const number = typeof getNumber === "function" ? getNumber() : null;
      if (!number) {
        console.warn("[TextPlus Mirror] number not available — skipping");
        return;
      }
      // Replace this console with your real TextPlus / secondary SMS / gateway call
      console.log(`[TextPlus Mirror] → ${number} | from ${source} | ${String(message).slice(0, 120)}`);
    } catch (err) {
      console.error("[TextPlus Mirror] non-blocking error (ignored):", err.message);
    }
  });
}

export default forwardToTextPlus;
