export function generateUUID(): string {
    if (typeof window !== "undefined" && window.crypto?.randomUUID) {
        // browser
        return window.crypto.randomUUID();
    }

    try {
        // server (Node.js >= 14.17 with the crypto module)
        const { randomUUID } = require("crypto");
        return randomUUID();
      } catch {
        // fallback (not cryptographically secure)
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
      }
}