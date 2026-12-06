import React, { useEffect, useState } from 'react';
import './CommonStyles.css';
import './Caesar.css';
import { ALPHABET, encrypt, decrypt } from './caesarCipher';

const EXAMPLE = 'i came i saw i conquered';

const Caesar = () => {
    const [input, setInput] = useState(EXAMPLE);
    const [shift, setShift] = useState('7');
    const [output, setOutput] = useState('');

    useEffect(() => {
        document.title = 'Caesar cipher | gillesvandevyver.com';
    }, []);

    // An empty or half-typed field ("" or "-") counts as 0 rather than NaN.
    const shiftValue = Number.parseInt(shift, 10) || 0;

    const run = (transform) => setOutput(transform(input, shiftValue));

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
            </div>
        </div>
    );
};

export default Caesar;
