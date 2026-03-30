import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import './index.css'
import { AuthProvider } from './features/auth/AuthContext';

=======
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import { AuthProvider } from './features/auth/AuthContext';
>>>>>>> 2716f7d (tp_3)
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
<<<<<<< HEAD
  <AuthProvider>
<App />
</AuthProvider>
=======
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
>>>>>>> 2716f7d (tp_3)
  </StrictMode>,
)
