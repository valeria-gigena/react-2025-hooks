export interface User {
    id: number;
    name: string;
    location: string;
    rol: string;
}

export const getUser = async (id:number): Promise<User> => {
    // Simular una llamada a una API con un retraso
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
        id: id,
        name: "Valeria",
        location: "Villa Allende, Cordoba",
        rol: "Fullstack Developer Senior",
    };
}