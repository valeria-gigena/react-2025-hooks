import { UserContext } from "@/10-useContext/context/UserContext"
import { Button } from "@/components/ui/button"
import { useContext } from "react";

export const ProfilePage = () => {

  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">

      <h1 className="text-4xl font-bold ">Perfil del usuario</h1>
      <pre className="my-4 w-[50%] overflow-x-auto"> {JSON.stringify(user, null, 2)  }</pre>

      <Button variant="destructive" onClick={ handleLogout}>
        Cerrar sesión
      </Button>
    </div>
  )
}
