import { useState } from "react"
import { X, Menu } from "lucide-react"
import { Link } from "react-router"

import Navbar from "../ui/Navbar"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <header className="flex justify-between items-center bg-purple-300 text-black px-8">

            <Link
                to="/"
                className="hover:text-blue-400 transition"
            >
                Icon
            </Link>

            <div className="hidden md:block">
                <Navbar />
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="relative z-50 md:hidden w-12 h-12 flex items-center justify-center cursor-pointer">
                <Menu size={25} className={`absolute trasition-all duration-500 ease-in-out ${isOpen ? "opacity-0 rotate-90" : "rotate-0 opacity-100"}`} />
                <X size={25} className={`absolute trasition-all duration-500 ease-in-out ${isOpen ? " rotate-0 opacity-100" : "opacity-0 rotate-90"} `} />
            </button>

            {/* МЕНЮ моб.*/}
            <div className={`fixed inset-0 z-40 bg-purple-300 flex items-center justify-center trasition-all duration-500 ease-in-out ${isOpen ? " translate-x-0" : " translate-x-full"}`}>
                <Navbar clickHandle={() => setIsOpen(false)} />
            </div>

        </header>)
}
