import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles.css'

// un solo cliente para toda la app, guarda la cache de las peticiones
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
      <StrictMode>
          <QueryClientProvider client={queryClient}>
              <App />
          </QueryClientProvider>
      </StrictMode>
);
