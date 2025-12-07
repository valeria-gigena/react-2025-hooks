import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Toaster } from 'sonner'
import { ProfessionalApp } from './10-useContext/ProfessionalApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster position="bottom-center" richColors />
    {/* <Suspense fallback={
      <div className="bg-gradient">
        <h1 className='text-2xl'>Cargando ...</h1>
      </div>
    }>
      <ClientInformation getUser={getUser(123)} />
    </Suspense> */}


    <ProfessionalApp>
    </ProfessionalApp>  </StrictMode>,
)
