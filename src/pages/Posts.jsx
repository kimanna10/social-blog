import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getPosts } from "../services/posts"
import { getCommentsByPostId } from "../services/comments"

export default function Posts() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadPosts() {
            try {
                const data = await getPosts()
                const postComments = await Promise.all(
                    data.map(async (post) => {
                        const comments = await getCommentsByPostId(post.id)
                        return {
                            ...post,
                            commentsQuantity: comments.length
                        }
                    })
                )
                setPosts(postComments)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadPosts()
    }, [])



    if (loading) return <p>Идет загрузка...</p>
    if (error) return <p>{error}</p>

    return (<main>
        <h1>Все посты</h1>

        <div className="flex flex-col gap-2">
            {posts.map((post) => (
                <Link className="flex border p-4 gap-3 items-center" to={`/posts/${post.id}`} key={post.id}>
                    <div className="w-56 h-40">
                        <img src={post.img} alt={`${post.title}-banner`} className="object-cover w-full h-full object-center" />
                    </div>
                    <div>
                        <h2>{post.title}</h2>
                        <p>Кол-во комментариев: {post.commentsQuantity}</p>
                    </div>

                </Link>
            ))}
        </div>
    </main>)
}