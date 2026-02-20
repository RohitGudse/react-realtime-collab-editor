
export default function UsersPanel({ cursors }) {
    return (
        <div className="users">
            {Object.keys(cursors).map(u => (
                <p ley={u}>{u}</p>
            ))}
        </div>
    )
}