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
