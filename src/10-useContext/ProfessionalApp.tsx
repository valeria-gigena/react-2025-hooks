
import { RouterProvider } from "react-router"
import { appRouter } from "./router/app.router"
import { UserContextProvider } from "./context/UserContext"

export const ProfessionalApp = () => {
    return (
        <div className="bg-gradient flex flex-col gap-4">
            <UserContextProvider>
            <RouterProvider router={appRouter} />
            </UserContextProvider>
        </div>
    )
}
