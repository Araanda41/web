import { useState } from "react";
import FormularioInscripcion from "./components/FormularioInscripcion.tsx";
import ListaInscritos from "./components/ListaInscritos.tsx";
import PanelPruebas from "./components/PanelPruebas.tsx";

export default function App() {
    // solo sirve para meter un dato roto a proposito y ver que zod lo pilla
    const [corrupto, setCorrupto] = useState(false);

    return (
        <main>
            <header className="cabecera">
                <p className="etiqueta">Circuito del Jarama · 12 de diciembre</p>
                <h1>Track <span>Day</span></h1>
                <p className="intro">Apúntate a la jornada de rodaje libre, elige tu dorsal y la escudería con la que quieres salir a pista.</p>
            </header>

            <PanelPruebas corrupto={corrupto} onCorrupto={setCorrupto} />

            <div className="columnas">
                <FormularioInscripcion />

                <section className="panel">
                    <h2>Parrilla</h2>
                    <ListaInscritos corrupto={corrupto} />
                </section>
            </div>
        </main>
    );
}
