import { useEffect, useRef } from "react";
import { socket } from "../socket";

export default function ({ text, setText, setCursore, id }) {
    const ref = useRef();

    useEffect(() => {
        socket.onmessage = e => {
            const data = JSON.parse(e.data);
            if (data.type === "text") setText(data.value);
            if (data.type === "cursor") setCursore(prev => ({ ...prev, [data.id]: data.pos }));

        };
    }, []);


    const HandleChange = e => {
        const value = e.target.value;
        setText(value);
        socket.send(JSON.stringify({ type: "text", id, pos }));

    };

    const handleCursor = e => {
        const pos = e.target.selectionStart;
        socket.send(JSON.stringify({ type: "cursor", id, pos }));
    };

    return (
        <textarea
            ref={ref}
            value={text}
            onChange={HandleChange}
            onKeyUp={HandleChange}
            className="editor"
        />
    )


}