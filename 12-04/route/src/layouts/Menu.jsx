import { NavLink } from "react-router-dom";
export default function Menu() {
    return (
        <nav>
            <ul>
                <li><NavLink to="/">Kezdőlap</NavLink></li>
                <li><NavLink to="/rolunk">Rólunk</NavLink></li>
                <li><NavLink to="/kapcsolat">Kapcsolat</NavLink></li>
            </ul>
        </nav>
    )
}
