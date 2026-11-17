interface Props {
    corrupto: boolean;
    onCorrupto: (valor: boolean) => void;
}

// casilla para meter un dato roto en la respuesta y ver que zod lo pilla
export default function PanelPruebas({ corrupto, onCorrupto }: Props) {
    return (
        <section className="pruebas" aria-label="Panel de pruebas">
            <p className="etiqueta">Box de pruebas</p>
            <label>
                <input type="checkbox" checked={corrupto} onChange={(e) => onCorrupto(e.target.checked)} />
                Meter un dato corrupto en la lista de inscritos
            </label>
        </section>
    );
}
