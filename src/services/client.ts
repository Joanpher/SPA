import axios from "axios";

export const cliente = axios.create({
    baseURL: "https://pokeapi.co/api/v2/"
})
