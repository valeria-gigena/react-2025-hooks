import { UserContext } from "@/10-useContext/context/UserContext"
import { Button } from "@/components/ui/button"
import { useContext } from "react"
import { Link } from "react-router"


export const AboutPage = () => {

  const { isAuthenticated, logout } = useContext(UserContext)
  return (
    <div className="flex flex-col justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Página sobre mi</h1>

      <div className="flex flex-col gap-2">
        {isAuthenticated &&
          <Link to="/profile" className="hover:text-blue-500 underline text-2xl">Perfil</Link>
        }
        {
          isAuthenticated ?
            <Button variant="destructive" className="mt-4" onClick={logout}>Salir</Button> :
            <Link to="/login" className="hover:text-blue-500 underline text-2xl">Iniciar Sesión</Link>}
      </div>
    </div >
  )
}
