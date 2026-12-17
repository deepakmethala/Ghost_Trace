import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Homepage from './pages/Homepage.jsx'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import Upload from './pages/Upload.jsx'
import Modal from './pages/Modal.jsx'
import Manage_modal from './pages/Manage_modal.jsx'
import Delete_Modal from './pages/Delete_Modal.jsx'
import About_Us from './pages/About_Us.jsx'
import Contact_Us from './pages/Contact_Us.jsx'
import Risk from './pages/Risk.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}></Route>
      <Route path='/register' element={<Register/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/Upload' element={<Upload/>}></Route>
      <Route path='/modal' element={<Modal/>}></Route>
      <Route path='/about' element={<About_Us/>}></Route>
      <Route path='/contact' element={<Contact_Us/>}></Route>
      <Route path='/manage_modal' element={<Manage_modal/>}></Route>
      <Route path='/delete_modal' element={<Delete_Modal/>}></Route>
      <Route path='/delete_modal' element={<Delete_Modal/>}></Route>
      <Route path='/risk' element={<Risk/>}></Route>

    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
