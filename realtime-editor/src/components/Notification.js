import { motion } from "framer-motion";

export default function Notification({ msg }) {
    if (!msg) return null;
    return (
        <motion.div initial={{ x: 300 }} animate={{ x: 0 }} className="note">
            {msg}
        </motion.div>
    );
}    
