import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Inicio from "./pages/Inicio"
import Categorias from "./pages/Categorias"
import Usuarios from "./pages/Usuarios"
import Productos from "./pages/Productos"
import Productos2 from "./pages/Productos2"

const App = () => {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Inicio/>}/>
      <Route path="/inicio" element={<Inicio/>}/>
      <Route path="/categorias" element={<Categorias/>}/>
      <Route path="/usuarios" element={<Usuarios/>}/>
      <Route path="/productos" element={<Productos/>}/>
      <Route path="/productos2" element={<Productos2/>}/>

      <Route path="/*" element={<Inicio/>}/>
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App