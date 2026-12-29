import './App.css'
import Home from './pages/Home'
import Users from './pages/Users'
import UserProfile from './pages/UserProfile'
import PostPage from './pages/PostPage'
import Posts from './pages/Posts'
import { Route, Routes } from 'react-router'
import Header from './components/sections/Header'
import UserForm from './components/ui/UserForm'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route path="/users/create" element={<UserForm />} />
        <Route path="/users/:id/edit" element={<UserForm />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostPage />} />
      </Routes>
    </>

  )
}

export default App
