import { useEffect, useState } from "react";
import "./Lista.css";

const BASE_URL = "http://localhost:3000/dolgozok/";

export default function Lista({ adatok }) {
    const [dolgozok, setDolgozok] = useState([]);
    useEffect(() => {
        try {
            const fetchDolgozok = async () => {
                const response = await fetch(BASE_URL)
                    .then((response) => response.json())
                    .catch((error) => console.error(error));
                setDolgozok(response);
            }
            fetchDolgozok();
        } catch (error) {
            console.error(error);
        }

    }, []);

    return (
        <div className="container my-4">
            <h1>Dolgozók listája</h1>
           <div class="table-responsive">
                <table class="table table-hover table-striped mb-0" id="employeeTable">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Név</th>
                            <th>Email</th>
                            <th>Telefon</th>
                            <th>Postai cím</th>
                            <th>Beosztás</th>
                            <th>Részleg</th>
                            <th class="text-end">Fizetés (Ft)</th>
                            <th class="text-center">Aktív</th>
                            <th class="text-center">Módosítás</th>
                            <th class="text-center">Törlés</th>
                        </tr>
                    </thead>
                    <tbody id="tableBody">
                        {dolgozok.map((dolgozo, index) => (
                            <tr key={dolgozo.id}>
                                <td>{index + 1}</td>
                                <td>{dolgozo.nev}</td>
                                <td>{dolgozo.email}</td>
                                <td>{dolgozo.telefon}</td>
                                <td>{dolgozo.postai_cim}</td>
                                <td>{dolgozo.beosztas}</td>
                                <td>{dolgozo.reszleg}</td>
                                <td class="text-end">{dolgozo.fizetes.toLocaleString()} Ft</td>
                                <td class="text-center">
                                    <span class={`badge ${dolgozo.aktiv ? 'bg-success' : 'bg-danger'}`}>
                                        {dolgozo.aktiv ? 'Igen' : 'Nem'}
                                    </span>
                                </td>
                                <td class="text-center">
                                    <button class="btn btn-sm btn-outline-primary">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                </td>
                                <td class="text-center">
                                    <button class="btn btn-sm btn-outline-danger">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}