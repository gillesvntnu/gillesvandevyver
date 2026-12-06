import React, { useEffect, useState } from 'react';
import './CommonStyles.css';
import './Caesar.css';
import { ALPHABET, encrypt, decrypt, crack } from './caesarCipher';

const EXAMPLE = 'i came i saw i conquered';
// Below this many alphabet characters, letter counts are too noisy to trust.
const SHORT_TEXT = 30;

/** Best language per shift, best shift first. */
function rankShifts(candidates) {
    const seen = new Set();
    return candidates.filter(({ shift }) => !seen.has(shift) && seen.add(shift));
}

const Caesar = () => {
    const [input, setInput] = useState(EXAMPLE);
    const [shift, setShift] = useState('7');
    const [output, setOutput] = useState('');
    const [guess, setGuess] = useState(null); // result of the last "Crack"

    useEffect(() => {
        document.title = 'Caesar cipher | gillesvandevyver.com';
    }, []);

    // An empty or half-typed field ("" or "-") counts as 0 rather than NaN.
    const shiftValue = Number.parseInt(shift, 10) || 0;

    const run = (transform) => {
        setGuess(null);
        setOutput(transform(input, shiftValue));
    };

    const runCrack = () => {
        const { candidates, sampleSize } = crack(input);
        const ranked = rankShifts(candidates);
        setGuess({ ranked, sampleSize });
        applyShift(ranked[0].shift);
    };

    // Used by "Crack" and by the alternative-shift buttons.
    const applyShift = (s) => {
        setShift(String(s));
        setOutput(decrypt(input, s));
    };

    return (
        <div className="project-page-container caesar-page">
            <h1>Caesar cipher</h1>
            <p>
                The Caesar cipher replaces every letter with the letter a fixed number of places
                further along in the alphabet. With a shift of 3, <code>hallo</code> becomes{' '}
                <code>kdoor</code>. Decrypting moves every letter back again, so the shift is the key.
            </p>
            <p>
                This page uses the Norwegian alphabet followed by a space
                (<code>{ALPHABET.trim()}</code> + space), so spaces are encrypted too.
                Anything else, such as uppercase letters, digits, punctuation and line breaks,
                is left unchanged.
            </p>

            <div className="vertical-card caesar-card">
                <label className="caesar-label" htmlFor="caesar-input">Text</label>
                <textarea
                    id="caesar-input"
                    className="caesar-textarea"
                    rows={5}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type or paste text here"
                />

                <div className="caesar-controls">
                    <label className="caesar-shift" htmlFor="caesar-shift">
                        Shift
                        <input
                            id="caesar-shift"
                            type="number"
                            step="1"
                            value={shift}
                            onChange={(e) => setShift(e.target.value)}
                        />
                    </label>
                    <button type="button" className="caesar-button" onClick={() => run(encrypt)}>
                        Encrypt
                    </button>
                    <button type="button" className="caesar-button caesar-button-secondary" onClick={() => run(decrypt)}>
                        Decrypt
                    </button>
                    <button
                        type="button"
                        className="caesar-button caesar-button-secondary"
                        onClick={runCrack}
                        title="Decrypt without knowing the shift, using letter frequencies"
                    >
                        Crack (no shift needed)
                    </button>
                </div>

                <label className="caesar-label" htmlFor="caesar-output">Result</label>
                <textarea
                    id="caesar-output"
                    className="caesar-textarea caesar-output"
                    rows={5}
                    value={output}
                    readOnly
                    placeholder="The result appears here"
                />

                {guess && (
                    <div className="caesar-guess" aria-live="polite">
                        <p>
                            Most likely shift: <strong>{guess.ranked[0].shift}</strong>{' '}
                            (reads most like {guess.ranked[0].language}).
                            {guess.sampleSize < SHORT_TEXT && (
                                <> With only {guess.sampleSize} letters to count, this guess may be
                                wrong. Try the alternatives below, or paste a longer text.</>
                            )}
                        </p>
                        <div className="caesar-alternatives">
                            <span>Other likely shifts:</span>
                            {guess.ranked.slice(1, 4).map(({ shift: s }) => (
                                <button
                                    type="button"
                                    key={s}
                                    className="caesar-chip"
                                    onClick={() => applyShift(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <h2 style={{ marginTop: '2.5rem' }}>How the cracking works</h2>
            <p>
                There are only {ALPHABET.length} possible shifts, so the page tries every one of them
                and asks which result looks most like real text. Every language uses its letters
                at typical rates: in English, <code>e</code>, <code>t</code> and <code>a</code> are
                common and <code>q</code> and <code>z</code> are rare, and the space is more common
                than any letter.
            </p>
            <p>
                Each candidate gets a score: the sum of the log-probabilities of its characters under
                English and Norwegian letter frequencies. The shift and language with the highest
                score win. This needs a few dozen letters to be reliable. On a single short word,
                several shifts can look equally plausible.
            </p>
        </div>
    );
};

export default Caesar;
