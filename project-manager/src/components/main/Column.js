import { useDroppable } from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import { motion } from "framer-motion";

export default function Column({ status, tasks }) {
    const { setNodeRef } = useDroppable({ id: status });


    return (

        <motion.div
            ref={setNodeRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ background: "#eee", padding: 15, width: 250 }}
        >
            <h3>{status.toUpperCase()}</h3>
            {tasks.filter(t => t.status === status).map(task => (
                <TaskCard key={task.id} task={task} />
            ))}
        </motion.div>
    );
}

