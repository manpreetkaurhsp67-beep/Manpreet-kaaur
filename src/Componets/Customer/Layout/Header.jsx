import { Link } from "react-router-dom";

export default function Header() {
   return (
      <>
         <div class="header_section">
            <div class="container">
               <nav class="navbar navbar-expand-lg navbar-light bg-light">
                  <Link class="navbar-brand" to="index.html"><img src="images/RESTAURENT2.avif" width="50px" /></Link>
                  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                     <span class="navbar-toggler-icon"></span>
                  </button>
                  <div class="collapse navbar-collapse" id="navbarSupportedContent">
                     <ul class="navbar-nav ml-auto">
                        <li class="nav-item active">
                           <Link class="nav-link" to="/">Home</Link>
                        </li>
                        <li class="nav-item">
                           <Link class="nav-link" to="/about">About</Link>
                        </li>
                        <li class="nav-item">
                           <Link class="nav-link" to="/contact">Contact</Link>
                        </li>
                     </ul>
                     <form class="form-inline my-2 my-lg-0">
                        <div class="login_bt">
                           <ul>
                              <li><Link to="/login"><span class="user_icon"><i class="fa fa-user" aria-hidden="true"></i></span>Login</Link></li>
                              <li><Link to="#"><i class="fa fa-search" aria-hidden="true"></i></Link></li>
                           </ul>
                        </div>
                     </form>
                  </div>
               </nav>
            </div>
         </div>

      </>
   )
}
