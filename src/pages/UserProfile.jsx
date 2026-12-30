import { useNavigate, useParams } from "react-router"
import { deleteUser, getUserById } from "../services/users"
import { useState, useEffect } from "react"
import { Link } from "react-router"

export default function UserProfile() {
    const { id } = useParams()

    const toPage = useNavigate()

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadUserById(userId) {
            try {
                const data = await getUserById(userId)
                setUser(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadUserById(id)
    }, [id])

    async function handleDelete() {
        const confirmWindow = window.confirm("Удалить пользователя?")
        if (!confirmWindow) return

        try {
            await deleteUser(user.id)
            toPage("/users")
        } catch (error) {
            setError(error.message)
        }
    }



    if (loading && !user) return <p>Идет загрузка...</p>
    if (error) return <p>{error}</p>

    return (
        <main>
            <h1>Профиль пользователя</h1>
            <div className="flex gap-4 p-4">
                <div className="w-40 h-40">
                    <img src={user.avatar} alt={`${user.nick}-avatar`} className="object-cover w-full h-full" />
                </div>
                <div className="flex flex-col gap-2">
                    <h2>{user.name}</h2>
                    <p>@{user.nick}</p>
                    <a href="mailto:{user.email}">{user.email}</a>
                    <p>{user.address.street} {user.address.house} {user.address.city}</p>
                </div>

                <div className="flex flex-col gap-2 items-start justify-start">
                    <Link to={`/users/${user.id}/edit`} className="p-2 bg-yellow-600 ">Изменить пользователя</Link>
                    <button onClick={handleDelete} className="p-2 bg-red-600 cursor-pointer">Удалить пользователя</button>
                </div>

            </div>


        </main>
    )
}