import { useState } from "react";

export const TrafficLight = () => {

    const [light, setlight] = useState<TrafficLightColor>("red");
    const colors = {
        red: "bg-red-500 animate-pulse",
        yellow: "bg-yellow-500 animate-pulse",
        green: "bg-green-500 animate-pulse"
    };

    type TrafficLightColor = keyof typeof colors;

    const handleChangeLight = (color: TrafficLightColor) => {
        setlight((prev) => { 
            console.log('anterior:', prev, 'nuevo:', color);
            return color 
        });
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
            <div className="flex flex-col items-center space-y-8">
                <div className={`w-32 h-32 ${light === 'red' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                <div className={`w-32 h-32 ${light === 'yellow' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                <div className={`w-32 h-32 ${light === 'green' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                <div className="flex gap-2">
                    <button
                        onClick={() => handleChangeLight('red')}
                        className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
                        Rojo
                    </button>
                    <button
                        onClick={() => handleChangeLight('yellow')}
                        className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
                        Amarillo
                    </button>
                    <button
                        onClick={() => handleChangeLight('green')}
                        className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
                        Verde
                    </button>
                </div>
            </div>
        </div>
    );
};