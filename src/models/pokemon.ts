export type RespuestaPokemon = {
  count: number
  next: string
  previous?: string
  results: ResultadoPokemon[]
}

export type ResultadoPokemon = {
  name: string
  url: string
}

export type TarjetaPokemon = {
  id: number
  nombre: string
  imagen: string
}
