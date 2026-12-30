import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getUsers } from "../services/users"

export default function Users() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadUsers() {
            try {
                const data = await getUsers()
                setUsers(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadUsers()
    }, [])



    if (loading) return <p>Идет загрузка...</p>
    if (error) return <p>{error}</p>

    return (<main>
        <h1>Пользоватаели</h1>
        <Link to="/users/create">Добавить пользователя</Link>

        <div className="flex flex-col gap-2">
            {users.map((user) => (
                <Link className="flex border p-4 gap-3 items-center" to={`/users/${user.id}`} key={user.id}>
                    <div className="w-10 h-10">
                        <img src={user.avatar} alt={`${user.nick}-avatar`} className="object-cover w-full h-full object-center" />
                    </div>
                    <h2>@{user.nick}</h2>
                </Link>
            ))}
        </div>
    </main>)
}