import type { RespuestaPokemon } from "../models/pokemon";
import { cliente } from "./client";

export async function obtenerPokemon(limite: number = 20, desplazamiento: number = 0) {
    const respuesta = await cliente.get<RespuestaPokemon>("pokemon", {
        params: {
            limit: limite,
            offset: desplazamiento,
        },
    })

    const pokemones = await Promise.all(
        respuesta.data.results.map(async (resultado) => {
            const detalles = await cliente.get(resultado.url)
            return {
                id: detalles.data.id,
                nombre: detalles.data.name,
                imagen: detalles.data.sprites.front_default,
            }
        })
    )

    return { data: pokemones, total: respuesta.data.count }
}

export async function obtenerPokemonPorNombre(nombre: string) {
    const detalles = await cliente.get(`pokemon/${nombre.toLowerCase()}`)
    return {
        id: detalles.data.id,
        nombre: detalles.data.name,
        imagen: detalles.data.sprites.front_default,
    }
}
