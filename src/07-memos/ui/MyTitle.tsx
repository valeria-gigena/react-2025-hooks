import { memo } from "react";

interface Props {
    title: string
}

export const MyTitle = memo(({ title }: Props) => {
    console.log('Rendering MyTitle with title:', title);
    return (
        <h1 className="text-2xl">{title}</h1>
    )
})
