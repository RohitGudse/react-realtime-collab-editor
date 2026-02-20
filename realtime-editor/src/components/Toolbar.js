export default function toolbar({ setText }) {
    return (
        <div className="toolbar">
            <button onClick={() => setText("")}>Clear</button>
            <button onClick={() => navigator.clipboard.writeText("Hello!")}>
                copy smaple
            </button>
        </div>
    );
}