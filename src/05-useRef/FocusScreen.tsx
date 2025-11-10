import { useRef } from "react";

export const FocusScreen = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const onClick = () => {
        inputRef.current?.focus();
    }
    return (
        <div className="bg-gradient flex flex-col items-center">
            <h1 className="text-2xl font-thin text-white mb-2">Focus Screen</h1>
            <input type="text" ref={inputRef} className="bg-white text-black px-4 py-2 rounded-md" />
            <button onClick={onClick} className="bg-blue-500 text-white px-4 py-2 rounded-md mt-2 cursor-pointer">
        Set focus
     </button>
        </div>
    )
}
