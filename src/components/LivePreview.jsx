// 5.5 Controlled input
import { useState } from "react";

function LivePreview() {
  const [text, setText] = useState("");

  return (
    <div className="drill">
      <h3>Live preview</h3>
      <label htmlFor="live-input">Type something</label>
      <input
        id="live-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: {text}</p>
    </div>
  );
}

export default LivePreview;
