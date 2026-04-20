import { Navigate, Route, Routes } from 'react-router-dom'
import { AccRoutes } from '.'



export const AppRouter = () => {

  return (
    <Routes>
      {/* Módulo de Accionistas */}
      <Route path='/*' element={<AccRoutes />} />

      <Route path='/*' element={<Navigate to={'/'} />} />
    </Routes>
  )
}
