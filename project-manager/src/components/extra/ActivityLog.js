export default function ActivityLog({ logs }) {
    return (
        <div style={{ width: 250, background: "#fafafa", padding: 15 }}>
            <h4>Activity</h4>
            {logs.map((l, i) => <p key={i}>{l}</p>)}
        </div>
    )
}