import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Verificar si hay usuario autenticado
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        navigate('/login')
      } else {
        setUser(user)
      }
    }

    checkUser()
  }, [navigate])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  if (!user) return <div>Cargando...</div>

  return (
    <div className="home-container">
      <h1>¡Bienvenido!</h1>
      <p>Email: {user.email}</p>
      <button onClick={handleLogout}>Cerrar Sesión</button>
    </div>
  )
}

export default Home