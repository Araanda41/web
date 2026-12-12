import type { Piloto, PilotoApi, RespuestaApi } from "./tipos";

const urlBase = "https://api.jolpi.ca/ergast/f1/2025";

// colores de las escuderias, los mismos de la M3
const coloresEscuderias: Record<string, string> = {
    red_bull: "#3671c6",
    mclaren: "#ff8000",
    ferrari: "#e8002d",
    mercedes: "#27f4d2",
    aston_martin: "#229971",
    alpine: "#ff87bc",
    williams: "#64c4ff",
    rb: "#6692ff",
    sauber: "#52e252",
    haas: "#b6babd"
};

export function colorEscuderia(id: string): string {
    return coloresEscuderias[id] ?? "#575c65";
}

// pasa un piloto de la api a la forma limpia, con valores por defecto si falta algo
function limpiarPiloto(p: PilotoApi): Piloto {
    return {
        id: p.Driver?.driverId ?? "",
        posicion: Number(p.position ?? 0),
        nombre: `${p.Driver?.givenName ?? ""} ${p.Driver?.familyName ?? ""}`.trim(),
        codigo: p.Driver?.code ?? "---",
        numero: p.Driver?.permanentNumber ?? "-",
        nacimiento: p.Driver?.dateOfBirth ?? "",
        nacionalidad: p.Driver?.nationality ?? "",
        escuderia: p.Constructors?.[0]?.name ?? "Sin escudería",
        escuderiaId: p.Constructors?.[0]?.constructorId ?? "",
        puntos: Number(p.points ?? 0),
        victorias: Number(p.wins ?? 0)
    };
}

// hace el fetch y devuelve la lista de pilotos, se usa solo desde el servidor
async function pedir(ruta: string): Promise<Piloto[]> {
    // revalidate: 3600 guarda la respuesta una hora (ISR), la clasificacion de 2025 ya no cambia
    // la api da 403 al user-agent que pone node por defecto, por eso mando uno propio
    const respuesta = await fetch(`${urlBase}${ruta}`, {
        headers: { "User-Agent": "paddock-m6" },
        next: { revalidate: 3600 }
    });

    // si la api falla lanzo un error y lo recoge el error.tsx de /pilotos
    if (!respuesta.ok) {
        throw new Error(`La API de F1 ha respondido con un error ${respuesta.status}`);
    }

    const datos: RespuestaApi = await respuesta.json();
    const listas = datos.MRData?.StandingsTable?.StandingsLists ?? [];
    if (listas.length === 0) {
        return [];
    }
    return (listas[0].DriverStandings ?? []).map(limpiarPiloto);
}

export async function pedirPilotos(): Promise<Piloto[]> {
    return pedir("/driverstandings.json?limit=100");
}

// devuelve null si el piloto no corrio en 2025, la pagina lo convierte en notFound()
export async function pedirPiloto(id: string): Promise<Piloto | null> {
    const pilotos = await pedir(`/drivers/${encodeURIComponent(id)}/driverstandings.json`);
    return pilotos[0] ?? null;
}
