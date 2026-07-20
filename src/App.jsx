import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import Layout from './Componets/Customer/Layout/Layout'
import Home from './Componets/Customer/home/Home'
import About from './Componets/Customer/About/About'
import Login from './Componets/auth/Login'
import Register from './Componets/auth/Register'
import Contact from './Componets/Customer/Contact/Contact'

import AdminLayout from './Componets/Admin/layout/AdminLayout'
import Dashboard from './Componets/Admin/pages/Dashboard'
import ManageCategories from './Componets/Admin/category/ManageCategories'
import AddCategory from './Componets/Admin/category/AddCategory'
import EditCategory from './Componets/Admin/category/EditCategory'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='' element={<Layout />}>
            <Route path='' element={<Home />}></Route>
            <Route path='/about' element={<About />}></Route>
            <Route path='/contact' element={<Contact />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Register />}></Route>
          </Route>

          <Route path='/admin' element={<AdminLayout />}>
            <Route path='categories' element={<ManageCategories />}></Route>
            <Route path='category/add' element={<AddCategory />}></Route>
            <Route path='category/edit/:id' element={<EditCategory />}></Route>
          </Route>

        </Routes>


      </BrowserRouter>
      <ToastContainer/>
    </> 
  )
}
export default App