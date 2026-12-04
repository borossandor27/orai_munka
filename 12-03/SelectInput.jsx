import { useState } from "react";

function SelectInput() {
  const [szin, setSzin] = useState("piros");
  const [varos, setVaros] = useState("");

  const varosok = ["Budapest", "Debrecen", "Szeged", "Pécs", "Győr"];

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Legördülő menü (select-option)</h2>

      {/* Egyszerű select */}
      <label htmlFor="szinSelect">Kedvenc szín: </label>
      <select
        id="szinSelect"
        value={szin}
        onChange={(e) => setSzin(e.target.value)}
      >
        <option value="piros">Piros</option>
        <option value="kék">Kék</option>
        <option value="zöld">Zöld</option>
        <option value="sárga">Sárga</option>
      </select>
      <p><strong>Kiválasztott szín:</strong> {szin}</p>

      <hr />

      {/* Dinamikus select tömb alapján */}
      <label htmlFor="varosSelect">Város: </label>
      <select
        id="varosSelect"
        value={varos}
        onChange={(e) => setVaros(e.target.value)}
      >
        <option value="">-- Válassz várost --</option>
        {varosok.map((v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
      <p><strong>Kiválasztott város:</strong> {varos || "(nincs kiválasztva)"}</p>
    </div>
  );
}

export default SelectInput;