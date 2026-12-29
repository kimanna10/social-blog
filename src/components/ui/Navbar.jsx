import { Link } from "react-router"
export default function Navbar() {
    return (
        <nav className=" py-5 flex gap-3">
            <Link
                to="/"
                className="hover:text-blue-400 transition"
            >
                Главная
            </Link>
            <Link
                to="/posts"
                className="hover:text-blue-400 transition"
            >
                Посты
            </Link>
            <Link
                to="/users"
                className="hover:text-blue-400 transition"
            >
                Пользователи
            </Link>

        </nav>)
}