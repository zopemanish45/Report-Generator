import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import { NotificationProvider } from "./context/NotificationContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <NotificationProvider>
      <App />
      </NotificationProvider>
    </BrowserRouter>
  </StrictMode>,
)
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>
// );