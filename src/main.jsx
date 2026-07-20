import { BrowserRouter } from "react-router";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CreateContext } from "./context/MyApp.jsx";


createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 <CreateContext>
      <App />
  </CreateContext>
  </BrowserRouter>
  
 
)
