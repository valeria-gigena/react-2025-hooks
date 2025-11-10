import { useEffect, useState } from "react"

interface Props {
    id: number
}
interface Pokemon {
    id: number
    name: string
    imageURL: string
}

const getPokemonById = async (id: number): Promise<Pokemon> => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const data = await response.json()
    return {
        id: data.id,
        name: data.name,
        imageURL: data.sprites.front_default,
    }
}

export const usePokemon = ({ id }: Props) => {

    const [pokemon, setPokemon] = useState<Pokemon | null>(null)
    const [isLoading, setisLoading] = useState(true)
    useEffect(() => {
        const fetchPokemon = async () => {
            const pokemonData = await getPokemonById(id)
            setPokemon(pokemonData)
            setisLoading(false)
        }
        fetchPokemon()
    }, [id])

    return { pokemon, isLoading ,
        formattedId: `#${id.toString().padStart(3, '0')}`
    }
}
