import { use, useState } from "react"
import { obtenerPokemon, obtenerPokemonPorNombre } from "../services/PokeService"
import { useQuery } from "@tanstack/react-query"
import { Button, Card, Row, Col, Pagination, Flex, Spin, Typography, Form, Input } from "antd"
import { useNavigate } from "react-router-dom"

const LIMITE = 20
export function useConsultaListaPokemon(page: number) {
    return useQuery({
        queryKey: ["Pokemon", page],
        queryFn: () => obtenerPokemon(LIMITE, (page - 1) * LIMITE),
    })
}

export function useConsultaBusquedaPokemon(nombre: string) {
    return useQuery({
        queryKey: ["PokemonBusqueda", nombre],
        queryFn: () => obtenerPokemonPorNombre(nombre),
        enabled: nombre.length > 0,
    })
}

export const Pokedex = () => {
    const [page, setPage] = useState(1)
    const [busqueda, setBusqueda] = useState("")

    const consultaLista    = useConsultaListaPokemon(page)
    const consultaBusqueda = useConsultaBusquedaPokemon(busqueda)
    const navegar = useNavigate()

    const estaBuscando = busqueda.length > 0


    const manejarBusqueda = (valores: { busqueda: string }) => {
        setBusqueda(valores.busqueda?.trim() ?? "")
        setPage(1)
    }
    const pokemonAMostrar = estaBuscando
        ? (consultaBusqueda.data ? [consultaBusqueda.data] : [])
        : (consultaLista.data?.data ?? [])

    const cargando = estaBuscando ? consultaBusqueda.isLoading : consultaLista.isLoading

    return (
        <>
            <Typography.Title level={2} style={{ textAlign: "center" }}>
                Pokemones de Joanpher
            </Typography.Title>

            <Form onFinish={manejarBusqueda} >
                <Form.Item name="busqueda">
                    <Input placeholder="Buscar Pokémon por nombre" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit">
                        Buscar
                    </Button>
                </Form.Item>
            </Form>

            {estaBuscando && consultaBusqueda.isError && (
                <p style={{ color: "red", textAlign: "center" }}>
                    Pokémon "{busqueda}" no encontrado.
                </p>
            )}
            {!estaBuscando && consultaLista.isError && (
                <p style={{ color: "red", textAlign: "center" }}>
                    Error al cargar los Pokémon.
                </p>
            )}
            <Flex justify="center">
                {cargando && <Spin />}
            </Flex>
            <Row gutter={[16, 16]}>
                {pokemonAMostrar.map((pokemon) => (
                    <Col key={pokemon.id} span={4}>
                        <Card 
                        onClick={()=>{
                            navegar('/poke-detalles/${pokemon.id}')
                        }}
                            hoverable
                            style={{ width: 240 }}
                            cover={
                                <img
                                    draggable={false}
                                    alt={pokemon.nombre}
                                    src={pokemon.imagen}
                                />
                            }
                        >
                            <Card.Meta
                                title={pokemon.nombre}
                                description={`#${pokemon.id}`}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
            {!estaBuscando && (
                <Flex justify="center" style={{ marginTop: 16 }}>
                    <Pagination
                        size="large"
                        total={consultaLista.data?.total}
                        current={page}
                        onChange={setPage}
                        showSizeChanger={false}
                    />
                </Flex>
            )}
        </>
    )
}
