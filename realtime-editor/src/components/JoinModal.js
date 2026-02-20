export default function ({ setName }) {
    return (
        <motion.div className="model" initial={{ y: -200 }} animate={{ y: 0 }}>
            <input placeholder="Enter name" onBlur={e => setName(e.target.value)} />
        </motion.div>
    );
}