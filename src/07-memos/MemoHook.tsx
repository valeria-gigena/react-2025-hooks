import { useCallback, useState } from "react";
import { MyTitle } from "./ui/MyTitle"
import { MySubtitle } from "./ui/MySubtitle";

export const MemoHook = () => {
    const [title, setTitle] = useState('Hola');
    const [subTitle, setSubTitle] = useState('Mundo');
    const handleMyAPI = useCallback(() => {
        console.log('Llama a mi API - ', subTitle);
    }, [subTitle]);
    return (
        <div className="bg-gradient flex flex-col gap-4">
            <h1 className="text-2xl font-thin text-white">
                Memo App
            </h1>
            <MyTitle title={title} />
            <MySubtitle subtitle={subTitle} callMyAPI={handleMyAPI} />
            <button onClick={() => setTitle('Hello, ' + new Date().getTime())} className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"> Cambiar Titulo</button>
            <button onClick={() => setSubTitle('World ')} className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"> Cambiar Subtitulo</button>
        </div>
    )
}
