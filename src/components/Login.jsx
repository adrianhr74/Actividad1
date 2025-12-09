import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [user, setUser] = React.useState('')
  const [pass, setPass] = React.useState('')
  const [error, setError] = React.useState(false)

  function submit(e) {
    e.preventDefault()

    if (user === 'admin' && pass === '1234') {
      localStorage.setItem('tienda_login', 'true')
      navigate('/home')
    } else {
      setError(true)
    }
  }

  if (error) {
    return (
      <section className="login">
        <h2>Usuario no válido</h2>
        <p>El usuario o la contraseña no existen</p>
        <button onClick={() => setError(false)}>Reintentar</button>
      </section>
    )
  }

  return (
    <section className="login">
      <h2>Iniciar sesión</h2>
      <form onSubmit={submit}>
        <label>
          Usuario
          <input value={user} onChange={e => setUser(e.target.value)} />
        </label>
        <label>
          Contraseña
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} />
        </label>
        <button type="submit">Entrar</button>
      </form>
    </section>
  )
}
