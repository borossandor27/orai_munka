import { useState } from "react";

function TextInput() {
  const [nev, setNev] = useState("");

  const handleChange = (e) => {
    setNev(e.target.value);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Szövegbevitel (input)</h2>
      <label htmlFor="nevInput">Név: </label>
      <input
        id="nevInput"
        type="text"
        value={nev}
        onChange={handleChange}
        placeholder="Írd be a neved..."
      />
      <p><strong>Beírt érték:</strong> {nev || "(üres)"}</p>
      <p><strong>Karakterek száma:</strong> {nev.length}</p>
    </div>
  );
}

export default TextInput;