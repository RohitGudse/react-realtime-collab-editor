import { scale } from "framer-motion";

export default function TaskCard({ task }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: task.id });

    const style = {
        transform: transform
            ? `translate(${transform.x}px,${transform.y}px)`
            : undefined
    };

    return (
        <motion.div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            whileHover={{ scale: 1.05 }}
            style={{ background: "white", padding: 10, margin: "10px 0", cursor: "grab", ...style }}
        >
            {task.title}
        </motion.div>
    );
}