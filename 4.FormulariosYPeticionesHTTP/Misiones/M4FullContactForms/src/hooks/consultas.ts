import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { crearInscrito, pedirInscritos } from "../datos/api.ts";

// claves de la cache de tanstack query, todas las de inscritos empiezan igual
export const claves = {
    inscritos: ["inscritos"],
    listaInscritos: (corrupto: boolean) => ["inscritos", "lista", { corrupto }]
};

// lista de inscritos, el modo corrupto va en la clave para tener su propia cache
export function useInscritos(corrupto: boolean) {
    return useQuery({
        queryKey: claves.listaInscritos(corrupto),
        queryFn: () => pedirInscritos(corrupto),
        // un dato corrupto no se arregla reintentando
        retry: false
    });
}

// manda la inscripcion y despues marca la lista como vieja para que se vuelva a pedir
export function useCrearInscrito() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: crearInscrito,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: claves.inscritos });
        }
    });
}
