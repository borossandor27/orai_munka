import { useState } from "react";

function RadioInput() {
  const [nem, setNem] = useState("");
  const [fizetesi, setFizetesi] = useState("kartyas");

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Választógomb (radio)</h2>

      {/* Nem kiválasztása */}
      <p><strong>Nem:</strong></p>
      {["Férfi", "Nő", "Egyéb"].map((opcio) => (
        <label key={opcio} style={{ marginRight: "15px" }}>
          <input
            type="radio"
            name="nem"
            value={opcio}
            checked={nem === opcio}
            onChange={(e) => setNem(e.target.value)}
          />
          {opcio}
        </label>
      ))}
      <p><strong>Kiválasztva:</strong> {nem || "(nincs kiválasztva)"}</p>

      <hr />

      {/* Fizetési mód */}
      <p><strong>Fizetési mód:</strong></p>
      <label style={{ display: "block" }}>
        <input
          type="radio"
          name="fizetes"
          value="kartyas"
          checked={fizetesi === "kartyas"}
          onChange={(e) => setFizetesi(e.target.value)}
        />
        Bankkártya
      </label>
      <label style={{ display: "block" }}>
        <input
          type="radio"
          name="fizetes"
          value="utanvet"
          checked={fizetesi === "utanvet"}
          onChange={(e) => setFizetesi(e.target.value)}
        />
        Utánvét
      </label>
      <label style={{ display: "block" }}>
        <input
          type="radio"
          name="fizetes"
          value="atutalas"
          checked={fizetesi === "atutalas"}
          onChange={(e) => setFizetesi(e.target.value)}
        />
        Átutalás
      </label>
      <p><strong>Kiválasztott fizetés:</strong> {fizetesi}</p>
    </div>
  );
}

export default RadioInput;