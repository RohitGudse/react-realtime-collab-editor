import { Activity, useState } from "react";


export default function AppLayout() {
    const [tasks, setTasks] = useState(initialTasks);
    const [logs, setLogs] = useState([]);

    const addLog = msg => setLogs(prevs => [msg, ...prev]);

    return (
        <div className="app">
            <Navbar />
            <div style={{ display: "flex" }}>
                <Sidebar />
                <Board tasks={tasks} setTasks={setTasks} addLog={addLog} />
                <ActivityLog logs={logs} />
            </div>
        </div>
    );
}