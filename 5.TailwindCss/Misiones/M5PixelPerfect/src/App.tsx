import Cabecera from "./components/Cabecera.tsx";
import FichaTecnica from "./components/FichaTecnica.tsx";
import Portada from "./components/Portada.tsx";

export default function App() {
    return (
        <>
            <Cabecera />
            <main>
                <Portada />
                <FichaTecnica />
            </main>
        </>
    );
}
