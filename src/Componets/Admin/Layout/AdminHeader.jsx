import { Link, useNavigate } from "react-router-dom"
import AuthService from './../../../services/AuthService'
export default function AdminHeader() {
   const nav = useNavigate()
   function  logout() {
      AuthService.logout()
      nav('/login')
   }
   return (
      <>
         <div class="header_section">
            <div class="container">
               <nav class="navbar navbar-expand-lg navbar-light bg-light">
                  <Link class="navbar-brand" to="index.html"><img  width="50px" src="images/RESTAURENT 2.avif" /></Link>
                  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                     <span class="navbar-toggler-icon"></span>
                  </button>
                  <div class="collapse navbar-collapse" id="navbarSupportedContent">
                     <ul class="navbar-nav ml-auto">
                        <li class="nav-item active">
                           <Link class="nav-link" to="/admin">Dashboard</Link>
                        </li>
                        <li class="nav-item">
                           <Link class="nav-link" to="/admin/categories">Categories</Link>
                        </li>
                        <li class="nav-item">
                           <Link class="nav-link" to="/admin/products">Products</Link>
                        </li>
                        <li class="nav-item">
                           <Link class="nav-link" to="" onClick={logout}>Logout</Link>
                        </li>
                      
                     </ul>
                     
                  </div>
               </nav>
            </div>
         </div>
      </>
   )
}