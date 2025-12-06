import { useState, useEffect } from "react";

export default function AddModal({ close, save, selected }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (selected) setText(selected.text);
  }, [selected]);

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2>NEW NOTE</h2>

        <input
          className="search-box"
          placeholder="Input your note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="modal-btns">
          <button
            onClick={close}
            style={{
              background: "#7b61ff",
              padding: "10px 20px",
              color: "white",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            CANCEL
          </button>
          <button
            onClick={() => {
              if (text.trim() !== "") save(text);
            }}
            style={{
              background: "#7b61ff",
              padding: "10px 20px",
              color: "white",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            APPLY
          </button>
        </div>
      </div>
    </div>
  );
}
