import  { useEffect, useState } from 'react'

const colors = {
    red: "bg-red-500 animate-pulse",
    yellow: "bg-yellow-500 animate-pulse",
    green: "bg-green-500 animate-pulse"
};

type TrafficLightColor = keyof typeof colors;

export const useTrafficLight = (initial: TrafficLightColor  ) => {
    const [light, setlight] = useState<TrafficLightColor>(initial);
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
    return { 
        countdown, 
        percentaje: (countdown / 5) * 100 ,
        greenLight: light === 'green' ? colors.green : 'bg-gray-500',
        redLight: light === 'red' ? colors.red : 'bg-gray-500',
        yellowLight: light === 'yellow' ? colors.yellow : 'bg-gray-500'


    };

}
