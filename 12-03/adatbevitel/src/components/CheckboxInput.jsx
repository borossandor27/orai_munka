import { useState } from 'react'

export default function CheckboxInput() {
    const [kedvenc, setKedvenc] = useState([]);
    
    const handleKedvencChange = (e) => {
        const { value, checked } = e.target; // az esemény célja a checkbox, így az e.target a checkbox input elemet jelenti
        setKedvenc(prev => {
            console.log('Previous state:', prev);
            console.log('New value:', value);
            if (checked) {
                return [...prev, value];
            } else {
                return prev.filter(item => item !== value);
            }
        });
    };

    return (
        <section>
            <h2>Jelölőnégyzet (checkbox)</h2>
            <p>Kedvenc gyümölcs kiválasztása:</p>
            {["Alma", "Banán", "Cseresznye", "Málna", "Szilva"].map((gyumolcs) => (
                <label key={gyumolcs} style={{ display: 'block', marginBottom: '5px' }}>
                    <input
                        type="checkbox"
                        name="gyumolcs"
                        value={gyumolcs}
                        checked={kedvenc.includes(gyumolcs)}
                        onChange={handleKedvencChange}
                    />
                    {gyumolcs}
                </label>
            ))}
        </section>
    )
}
              