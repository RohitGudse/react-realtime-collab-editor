export default function ThemeToggle({ drak, setDark }) {
    return (
        <button onClick={() => setDark(!drak)}>
            {dark ? "Light" : "Dark"}
        </button>
    );
}