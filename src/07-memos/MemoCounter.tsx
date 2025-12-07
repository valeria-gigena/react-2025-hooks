import { useCounter } from "@/hooks/useCounter"
import { useMemo } from "react";

const heavyStuff = ( iteration: number ) => {
    console.time('heavyStuff');
    for ( let i = 0; i < iteration; i++ ) {
        console.log('Ahi vamos...')
    }
    console.timeEnd('heavyStuff');
    return `${ iteration } iteraciones realizadas`
}

export const MemoCounter = () => {

    const { count, increment } = useCounter(40000);
    const { count: count2, increment: increment2  } = useCounter(20000);

    const myHeavyStuff = useMemo(() => heavyStuff( count ), [count]);

    return (
        <div className="bg-gradient flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Memo - useMemo</h1>
            <hr></hr>
            <h4>Counter: {count}</h4>
            <h4>Counter 2: {count2}</h4>
           
            <button onClick={increment} className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"> + 1 </button>
            <button onClick={increment2} className="bg-indigo-500 text-white px-4 py-2 rounded-md cursor-pointer"> + 1 Counter 2 </button>
        </div>
    )
}
