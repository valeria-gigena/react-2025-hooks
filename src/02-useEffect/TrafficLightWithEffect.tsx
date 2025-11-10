import { useEffect, useState } from "react";

export const TrafficLightWithEffect = () => {

    const [light, setlight] = useState<TrafficLightColor>("red");
    const colors = {
        red: "bg-red-500 animate-pulse",
        yellow: "bg-yellow-500 animate-pulse",
        green: "bg-green-500 animate-pulse"
    };

    type TrafficLightColor = keyof typeof colors;
    const [countdown, setCountdown] = useState(5)
    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown((prev) => {
                if (prev === 1) {
                    setlight((prev) => {
                        if (prev === "red") return "green";
                        if (prev === "yellow") return "red";
                        return "yellow";
                    });
                    return 5;
                }
                else {

                } return prev - 1;
            });


        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [countdown, light]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
            <div className="flex flex-col items-center space-y-8">
                <h1 className="text-white text-2xl mb-4">Semáforo Automático</h1>
                <h2 className="text-gray-400">El semáforo cambiará en {countdown} segundos.</h2>
                <div className="w-64 mb-4 bg-gray-500 rounded-full overflow-hidden">
                    <div className="bg-blue-500 rounded-full transition-all h-2" style={{ width: `${(countdown / 5) * 100}%` }}></div>
                </div>
                <div className="flex flex-col items-center space-y-8">
                    <div className={`w-32 h-32 ${light === 'red' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                    <div className={`w-32 h-32 ${light === 'yellow' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                    <div className={`w-32 h-32 ${light === 'green' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
                    <div className="flex gap-2">
                    </div>
                </div>
            </div>
        </div>
    );
};