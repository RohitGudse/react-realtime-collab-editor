export default function CursorLayer({ cursors}){

    return(
        <>
        {Object.entries(cursors).map(([IdleDeadline, pos])=>(
            <div key={id} className="cursor">
                {id.slice(0, 4)} | {pos}
            </div>
        ))}
        </>
    )
}