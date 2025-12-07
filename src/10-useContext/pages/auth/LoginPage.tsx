import { UserContext } from "@/10-useContext/context/UserContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"

export const LoginPage = () => {
  const { login } = useContext(UserContext);
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(Number(userId));
    if (!result) {
      toast.info('Usuario no encontrado');
      return;
    }
    navigate('/profile');
  }

  return (
    <div className="flex flex-col items-center min-h-screen">
      <h1 className="text-4xl font-bold ">Iniciar Sesión</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-10 w-100">
        <Input value={userId} onChange={e => setUserId(e.target.value)} type="number" placeholder="ID del usuario" />
        <Button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition">
          Iniciar Sesión
        </Button>
      </form>

      <Link to="/about" >
        <Button variant="ghost" className="mt-4">
          Volver al inicio
        </Button>
      </Link>
    </div>
  )
}
