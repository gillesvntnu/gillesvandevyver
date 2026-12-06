/* Caesar cipher, ported line for line from caesar.py.
 *
 * The alphabet is the Norwegian a-z + æøå followed by a space, which
 * reproduces the example in the assignment exactly (space -> 'g' with
 * shift 7). Characters not in the alphabet (newlines, digits, punctuation,
 * uppercase letters) are passed through unchanged. */

export const ALPHABET = 'abcdefghijklmnopqrstuvwxyzæøå ';

/** Shift one character `shift` places in ALPHABET, wrapping around.
 *  Characters not in ALPHABET are returned unchanged. */
function shiftChar(char, shift) {
  const index = ALPHABET.indexOf(char); // position in the alphabet, -1 if not found
  if (index === -1) return char;
  const n = ALPHABET.length;
  // JavaScript's % keeps the sign of the left side (-3 % 30 === -3), unlike
  // Python's, so add n once more to always land in 0..n-1.
  return ALPHABET[((index + shift) % n + n) % n];
}

export function encrypt(text, shift) {
  // NFC so that 'å' written as 'a' + combining ring is treated as one letter.
  return Array.from(text.normalize('NFC'), (char) => shiftChar(char, shift)).join('');
}

export function decrypt(text, shift) {
  return encrypt(text, -shift);
}

/* ── Cracking without the key: frequency analysis ───────────────────────────
 *
 * There are only ALPHABET.length (30) possible shifts, so we try them all and
 * ask which candidate plaintext looks most like real language.
 *
 * "Looks like real language" = log-likelihood under a letter-frequency
 * profile: sum over characters of log P(char). A candidate full of e, t, a
 * and spaces scores high; one full of q, x and æ scores low. Log-likelihood
 * is more robust than chi-squared on short texts, because it does not blow
 * up when an expected count is near zero.
 *
 * Letter frequencies (percent of letters) are from the Wikipedia "Letter
 * frequency" table. That table has no Norwegian column, so the closely
 * related Danish column stands in for Norwegian (same alphabet, near-identical
 * spelling until 1907). Space is in our alphabet and is the single most
 * common character in running text, so it gets an assumed share of 18% and
 * the letters share the remaining 82%. */

const LETTER_FREQUENCIES = {
  English: {
    a: 8.167, b: 1.492, c: 2.782, d: 4.253, e: 12.702, f: 2.228, g: 2.015,
    h: 6.094, i: 6.966, j: 0.153, k: 0.772, l: 4.025, m: 2.406, n: 6.749,
    o: 7.507, p: 1.929, q: 0.095, r: 5.987, s: 6.327, t: 9.056, u: 2.758,
    v: 0.978, w: 2.360, x: 0.150, y: 1.974, z: 0.074,
  },
  Norwegian: {
    a: 6.025, b: 2.000, c: 0.565, d: 5.858, e: 15.453, f: 2.406, g: 4.077,
    h: 1.621, i: 6.000, j: 0.730, k: 3.395, l: 5.229, m: 3.237, n: 7.240,
    o: 4.636, p: 1.756, q: 0.007, r: 8.956, s: 5.805, t: 6.862, u: 1.979,
    v: 2.332, w: 0.069, x: 0.028, y: 0.698, z: 0.034, æ: 0.872, ø: 0.939,
    å: 1.190,
  },
};

const SPACE_SHARE = 0.18;
// Floor for characters a language (almost) never uses, e.g. 'æ' in English,
// so one odd character lowers the score instead of making it -Infinity.
const MIN_PROBABILITY = 1e-5;

/** log P(char) for every alphabet position, per language. */
const LOG_PROBS = Object.fromEntries(
  Object.entries(LETTER_FREQUENCIES).map(([language, freqs]) => {
    const letterTotal = Object.values(freqs).reduce((a, b) => a + b, 0);
    const logProbs = Array.from(ALPHABET, (char) => {
      const p = char === ' '
        ? SPACE_SHARE
        : ((freqs[char] || 0) / letterTotal) * (1 - SPACE_SHARE);
      return Math.log(Math.max(p, MIN_PROBABILITY));
    });
    return [language, logProbs];
  }),
);

/** Try every shift and rank them by how language-like the decryption looks.
 *
 *  Returns [{ shift, language, score }, ...], best first, plus the number of
 *  alphabet characters the decision was based on.
 *
 *  Counts the ciphertext once, then scores each shift from the 30 counts,
 *  without decrypting: O(text length + shifts × alphabet size). */
export function crack(text) {
  const n = ALPHABET.length;
  const counts = new Array(n).fill(0);
  for (const char of text.normalize('NFC')) {
    const index = ALPHABET.indexOf(char);
    if (index !== -1) counts[index] += 1;
  }
  const sampleSize = counts.reduce((a, b) => a + b, 0);

  const candidates = [];
  for (const [language, logProbs] of Object.entries(LOG_PROBS)) {
    for (let shift = 0; shift < n; shift += 1) {
      let score = 0;
      for (let i = 0; i < n; i += 1) {
        // Ciphertext character i decrypts to plaintext character i - shift.
        score += counts[i] * logProbs[(i - shift + n) % n];
      }
      candidates.push({ shift, language, score });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  return { candidates, sampleSize };
}
