import './Style/index.css'
import './Style/header.css'

import logo from "./assets/Logo2.png";

export default function App() {

    return (
        <div className="sticky-top w-100 p-2 bg-cinza d-flex justify-content-between container align-items-center">

            <div>
                <img
                    className="w-25 bg-w pill"
                    src={logo}
                    alt="Logo"
                />
            </div>

            <a
                className="w-10 btn btn-clinica pill"
                href="https://wa.me/5511978488334?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
            >
                Agendar
            </a>

        </div>
    )
}