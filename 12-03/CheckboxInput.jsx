import { useState } from "react";

function CheckboxInput() {
  const [elfogad, setElfogad] = useState(false);
  const [kedvenc, setKedvenc] = useState([]);

  const handleKedvencChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setKedvenc([...kedvenc, value]);
    } else {
      setKedvenc(kedvenc.filter((item) => item !== value));
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Jelölőnégyzet (checkbox)</h2>

      {/* Egyetlen checkbox */}
      <label>
        <input
          type="checkbox"
          checked={elfogad}
          onChange={(e) => setElfogad(e.target.checked)}
        />
        Elfogadom a feltételeket
      </label>
      <p><strong>Elfogadva:</strong> {elfogad ? "Igen" : "Nem"}</p>

      <hr />

      {/* Több checkbox - tömb kezelése */}
      <p>Kedvenc gyümölcsök:</p>
      {["Alma", "Körte", "Szilva"].map((gyumolcs) => (
        <label key={gyumolcs} style={{ display: "block" }}>
          <input
            type="checkbox"
            value={gyumolcs}
            checked={kedvenc.includes(gyumolcs)}
            onChange={handleKedvencChange}
          />
          {gyumolcs}
        </label>
      ))}
      <p><strong>Kiválasztva:</strong> {kedvenc.join(", ") || "(nincs)"}</p>
    </div>
  );
}

export default CheckboxInput;