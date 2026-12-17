import {useState, useEffet} from 'react'

const BASE_URL = 'http://localhost:3000/nyelvek'

export default function Urlap() {
    const [formData, setFormData] = useState({
        id: '',
        programozasiNyelv: '',
        ev: ''
    }); // egyezzen meg a JSON objektum kulcsaival


    async function kuldes(e) {
        e.preventDefault(); 
        console.log(formData);
        await fetch(BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({"programozasiNyelv": formData.programozasiNyelv, "ev": formData.ev})
        })
        .then(response => response.json())
        .then(data => {
            console.log('Sikeres rögzítés:', data);
        })
        .catch(error => {
            console.error('Hiba a rögzítés során:', error);
        });
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
        console.log(formData); // Ellenőrzéshez, hogy a formData frissül-e
    };

    return (
            <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-lg-7 col-md-9">

                <div className="card shadow-sm border-0">
                    <div className="card-header bg-dark text-white py-3">
                        <h1 className="h4 mb-0 text-center">Új programozási nyelv rögzítése</h1>
                    </div>

                    <div className="card-body p-4">
                        <form action="#" method="post" noValidate>

                            <div className="mb-3">
                                <label htmlFor="id" className="form-label fw-semibold">
                                    Azonosító <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="id"
                                    name="id"
                                    min="1"
                                    max="999"
                                    placeholder="pl. 22"
                                    required
                                    readOnly />
                                <div className="form-text">
                                    Egyedi pozitív egész szám (1–999).
                                </div>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="programozasiNyelv" className="form-label fw-semibold">
                                    Programozási nyelv neve <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="programozasiNyelv"
                                    name="programozasiNyelv"
                                    maxLength="50"
                                    placeholder="pl. Kotlin"
                                    value={formData.programozasiNyelv}
                                    onChange={handleChange}
                                    required />
                                <div className="form-text">
                                    Legfeljebb 50 karakter.
                                </div>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="ev" className="form-label fw-semibold">
                                    Megjelenés éve <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="ev"
                                    name="ev"
                                    min="1900"
                                    max="2100"
                                    placeholder="pl. 2011"
                                    value={formData.ev}
                                    onChange={handleChange}
                                    required />
                                <div className="form-text">
                                    Évszám 1900 és 2100 között.
                                </div>
                            </div>

                            <div className="d-flex gap-2 justify-content-end">
                                <button type="reset" className="btn btn-outline-secondary">
                                    Mégse
                                </button>
                                <button type="submit" className="btn btn-outline-primary" onClick={kuldes}>
                                    Rögzítés
                                </button>
                                <button type="button" className="btn btn-outline-danger">
                                    Törlés
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    </div>
    )
}