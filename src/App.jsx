import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Header from "./components/Header";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {


  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="menu" element={<Menu/>}/>
        <Route path="about"  element={<About/>}/>
        <Route path="contact" element={<Contact/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
