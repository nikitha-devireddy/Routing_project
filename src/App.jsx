import home from "./Components/home"
import dashboard from "./Components/dashboard"
import login from "./Components/login"
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"

function App() {
  <BrowserRouter>
  <Routes>
    <Route path="/ " element={<home/>}/>
    <Route path="/login " element={<login/>}/>
    <Route path="/dashboard" element={<dashboard/>}/>
    </Routes>
  </BrowserRouter>
  


}

export default App
