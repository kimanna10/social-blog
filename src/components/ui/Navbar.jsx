import { Link } from "react-router"
export default function Navbar({ clickHandle }) {
    return (
        <nav className="py-5 flex gap-3 md:flex-row md:items-end items-center flex-col">
            <Link
                to="/"
                className="hover:text-blue-400 transition"
                onClick={clickHandle}
            >
                Главная
            </Link>
            <Link
                to="/posts"
                className="hover:text-blue-400 transition"
                onClick={clickHandle}
            >
                Посты
            </Link>
            <Link
                to="/users"
                className="hover:text-blue-400 transition"
                onClick={clickHandle}
            >
                Пользователи
            </Link>

        </nav>)
}