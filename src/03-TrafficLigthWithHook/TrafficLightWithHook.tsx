import { useTrafficLight } from "../hooks/useTrafficLight";

export const TrafficLightWithHook = () => {

   const { countdown , percentaje, greenLight, redLight, yellowLight } = useTrafficLight( "red" );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
            <div className="flex flex-col items-center space-y-8">
                <h1 className="text-white text-2xl mb-4">Semáforo Automático</h1>
                <h2 className="text-gray-400">El semáforo cambiará en {countdown} segundos.</h2>
                <div className="w-64 mb-4 bg-gray-500 rounded-full overflow-hidden">
                    <div className="bg-blue-500 rounded-full transition-all h-2" style={{ width: `${percentaje}%` }}></div>
                </div>
                <div className="flex flex-col items-center space-y-8">
                    <div className={`w-32 h-32 ${redLight} rounded-full`}></div>
                    <div className={`w-32 h-32 ${yellowLight} rounded-full`}></div>
                    <div className={`w-32 h-32 ${greenLight} rounded-full`}></div>
                    <div className="flex gap-2">
                    </div>
                </div>
            </div>
        </div>
    );
};