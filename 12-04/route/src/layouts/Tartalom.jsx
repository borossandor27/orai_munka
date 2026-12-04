import { Routes, Route } from "react-router-dom";
import Kezdolap from "../pages/Kezdolap";
import Rolunk from "../pages/Rolunk";
import Kapcsolat from "../pages/Kapcsolat";

export default function Tartalom() {
    return (
        <main>
            <h2>Tartalom</h2>
            <Routes>
                <Route path="/" element={<Kezdolap />} />  // a NavLink to="/" hivatkozásához tartozó útvonal
                <Route path="/rolunk" element={<Rolunk />} />
                <Route path="/kapcsolat" element={<Kapcsolat />} />
            </Routes>
        </main>
    )
}
