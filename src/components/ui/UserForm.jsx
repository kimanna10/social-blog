import { useEffect, useState } from "react"
import { createUser, getUserById, updateUser } from "../../services/users"
import { useNavigate, useParams } from "react-router"

export default function UserForm() {
    const { id } = useParams()
    const toPage = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        nick: "",
        avatar: "",
        email: "",
        address: {
            house: "",
            street: "",
            city: ""
        }
    })

    const [message, setMessage] = useState("")

    useEffect(() => {
        if (id) {
            async function loadUser() {
                try {
                    const data = await getUserById(id)
                    setFormData(data)
                } catch (error) {
                    setMessage(`Произошла ошибка: ${error.messag}`)
                }
            }
            loadUser()
        }

    }, [id])


    function handleChange(event) {
        const { name, value } = event.target
        if (name.startsWith("address.")) {
            const addressField = name.split(".")[1]
            setFormData({
                ...formData,
                address: {
                    ...formData.address,
                    [addressField]: value
                }
            })
        } else {
            setFormData({
                ...formData,
                [name]: value
            })
        }
    }

    async function handleSubmit(event) {
        event.preventDefault()

        try {
            if (id) {
                await updateUser(id, formData)
                setMessage("Успешное обновление!")
                toPage(`/users/${id}`)
            } else {
                await createUser(formData)
                setMessage("Пользователь успешно добавился!")
                setFormData({
                    name: "",
                    nick: "",
                    avatar: "",
                    email: "",
                    address: {
                        house: "",
                        street: "",
                        city: ""
                    }
                })
                toPage("/users")
            }
        }
        catch (error) {
            setMessage(`Произошла ошибка: ${error.messag}`)
        }
    }

    return (
        <div>
            <h1>{id ? "Редактировать пользователя" : "Добавить пользователя"}</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Введие имя" value={formData.name} onChange={handleChange} />
                <input type="text" name="nick" placeholder="Введие ник" value={formData.nick} onChange={handleChange} />
                <input type="text" name="avatar" placeholder="Прикрепите ссылку на аватар" value={formData.avatar} onChange={handleChange} />
                <input type="email" name="email" placeholder="Введие email" value={formData.email} onChange={handleChange} />

                <input type="text" name="address.house" placeholder="Введие дом" value={formData.address.house} onChange={handleChange} />
                <input type="text" name="address.street" placeholder="Введие улицу" value={formData.address.street} onChange={handleChange} />
                <input type="text" name="address.city" placeholder="Введие город" value={formData.address.city} onChange={handleChange} />

                <button type="submit">{id ? "Сохранить изменения" : "Добавить пользователя"}</button>
            </form>
            <p>{message}</p>
        </div>
    )
}