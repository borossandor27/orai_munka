import { Route, Routes } from "react-router-dom";
import Lista from "../pages/Lista";
import Urlap from "../pages/Urlap";
import { useState, useEffect } from "react";

const BASE_URL = "http://localhost:3000/dolgozok/";

export default function Tartalom() {
    
    return (
        <main className="container my-4">
            <Routes>
                <Route path="/" element={<Lista />}/>
                <Route path="/urlap" element={<Urlap />} />
            </Routes>
        </main>
    )
}