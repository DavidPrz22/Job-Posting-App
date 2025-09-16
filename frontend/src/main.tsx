import { createRoot } from 'react-dom/client'
import AppContext from './context/AppContext.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <AppContext>
        <App />
    </AppContext>
)
