import React, { useState } from 'react';

export default function TextBar(props) {
  const [text, setText] = useState('');

  const handleUpClick = (e) => {
    e.preventDefault();
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  const clearText = () => {
    setText("");
    props.showAlert("Text Cleared!", "success");
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to Clipboard!", "success");
  };

  const removeSpace = () => {
    let newText = text.trim().split(/\s+/).join(" ");
    setText(newText);
    props.showAlert("Extra spaces removed!", "success");
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <>
      <h1 style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        {props.heading}
      </h1>

      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          rows="8"
          style={{
            backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
            color: props.mode === 'dark' ? 'white' : '#042743'
          }}
        ></textarea>
      </div>

      <button
        className="btn btn-primary"
        onClick={handleUpClick}
        disabled={text.length === 0}
      >
        Convert Uppercase
      </button>

      <button
        className="btn btn-primary mx-2"
        onClick={clearText}
        disabled={text.length === 0}
      >
        Clear Text
      </button>

      <button
        className="btn btn-primary mx-2"
        onClick={copyText}
        disabled={text.length === 0}
      >
        Copy Text
      </button>

      <button
        className="btn btn-primary mx-2"
        onClick={removeSpace}
        disabled={text.length === 0}
      >
        Remove Extra Spaces
      </button>

      <div
        className="container my-5"
        style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}
      >
        <h2>Your Text Summary</h2>
        <p>{wordCount} words and {text.length} characters</p>
        <p>{0.008 * wordCount} minutes read</p>

        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
      </div>
    </>
  );
}