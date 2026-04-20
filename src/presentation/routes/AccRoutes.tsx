import { Route, Routes, Navigate } from 'react-router-dom';
import { AppProvider } from '../pages/Acc/context/AppContext';
import { AppShell } from '../pages/Acc/components/layout/Layout';
import ConsultaPage from '../pages/Acc/pages/ConsultaPage';
import '../pages/Acc/styles/globals.css';


export const AccRoutes = () => {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<ConsultaPage />} />
          <Route path='/*' element={<Navigate to="/" />} />
        </Routes>
      </AppShell>
    </AppProvider>
  );
};
