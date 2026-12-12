// forma de los datos tal y como llegan de la api de jolpica (igual que en la M3)
export interface PilotoApi {
    position?: string;
    points?: string;
    wins?: string;
    Driver?: {
        driverId?: string;
        permanentNumber?: string;
        code?: string;
        givenName?: string;
        familyName?: string;
        dateOfBirth?: string;
        nationality?: string;
    };
    Constructors?: {
        constructorId?: string;
        name?: string;
    }[];
}

export interface RespuestaApi {
    MRData?: {
        StandingsTable?: {
            StandingsLists?: {
                DriverStandings?: PilotoApi[];
            }[];
        };
    };
}

// forma limpia que usa la app
export interface Piloto {
    id: string;
    posicion: number;
    nombre: string;
    codigo: string;
    numero: string;
    nacimiento: string;
    nacionalidad: string;
    escuderia: string;
    escuderiaId: string;
    puntos: number;
    victorias: number;
}

// una vuelta del libro de tiempos, es lo que guarda y devuelve mi api
export interface Vuelta {
    id: number;
    piloto: string;
    circuito: string;
    tiempo: string;
}
