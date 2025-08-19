import './Header.css';
import { Link } from 'react-router-dom';
import { useState , useEffect } from 'react';
import Auth from '../AuthComponent/Auth';

function Header()
{

  const [ HeaderContent , setHeaderContent ] = useState();

  useEffect(()=>{
    setInterval(()=>{
      if(localStorage.getItem("token")!==undefined && localStorage.getItem("role")==="admin")
      {
        setHeaderContent(<>
        <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
        <a className="nav-item nav-link active"><Link to="/admin" >Admin Home</Link></a>
        <a class="nav-item nav-link"><Link to="/manageusers" >Manage users</Link></a>
        <a class="nav-item nav-link"><Link to="/addcategory" >Add Category</Link></a>
        <a class="nav-item nav-link"><Link to="/addsubcategory" >Add SubCategory</Link></a>
        </div>
        <div className="nav-item dropdown">
        <a
        href="#"
        className="nav-link dropdown-toggle"
        data-bs-toggle="dropdown"
        >
        Settings
        </a>
        <div className="dropdown-menu fade-up m-0">
        <a className="dropdown-item"><Link to="/cpadmin">Change Password</Link>
        </a>
        <a className="dropdown-item"><Link to="/epadmin">Edit Profile</Link>
        </a>
        </div>
        </div>
        <a className="btn btn-primary py-4 px-lg-5 d-none d-lg-block">
        <Link style={{"color":"white"}} to="/logout">Logout</Link>
        <i className="fa fa-arrow-right ms-3" />
        </a>
        </div>   
        </>);
      }
      else if(localStorage.getItem("token")!=undefined && localStorage.getItem("role")==="user")
      {
        setHeaderContent(<>
        <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
        <a className="nav-item nav-link active"><Link to="/user" >User Home</Link></a>
        <a class="nav-item nav-link"><Link to="/manageusers" >Manage users</Link></a>
        {/*<a class="nav-item nav-link"><Link to="/addcategory" >Add Category</Link></a>
        <a class="nav-item nav-link"><Link to="/addsubcategory" >Add SubCategory</Link></a>*/}
        <a class="nav-item nav-link"><Link to="/viewcategory" > View Category</Link></a>
        <a class="nav-item nav-link"><Link to="/addtender" >Add Tender</Link></a>
        <a class="nav-item nav-link"><Link to="/viewbidp" >View Tender</Link></a>
        </div>
        <div className="nav-item dropdown">
        <a
        href="#"
        className="nav-link dropdown-toggle"
        data-bs-toggle="dropdown"
        >
        Settings
        </a>
        <div className="dropdown-menu fade-up m-0">
        <a className="dropdown-item"><Link to="/cpadmin">Change Password</Link>
        </a>
        <a className="dropdown-item"><Link to="/epadmin">Edit Profile</Link>
        </a>
        </div>
        </div>
        <a className="btn btn-primary py-4 px-lg-5 d-none d-lg-block">
        <Link style={{"color":"white"}} to="/logout">Logout</Link>
        <i className="fa fa-arrow-right ms-3" />
        </a>
        </div>   
        </>);
      }
      else
      {
        setHeaderContent(<>
        <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
        <a className="nav-item nav-link active"><Link to="/" >Home</Link>
        </a>
        <a className="nav-item nav-link">
        <Link to="about" >About</Link>
        </a>
        <a className="nav-item nav-link">
        <Link to="contact" >Contact</Link>
        </a>
        <a className="nav-item nav-link">
        <Link to="/register" >Register</Link>
        </a>
        <div className="nav-item dropdown">
        <a
        href="#"
        className="nav-link dropdown-toggle"
        data-bs-toggle="dropdown"
        >
        Services
        </a>
        <div className="dropdown-menu fade-up m-0">
        <a href="feature.html" className="dropdown-item">
        General Services
        </a>
        <a href="quote.html" className="dropdown-item">
        Premium Services
        </a>
        <a href="team.html" className="dropdown-item">
        Our Team Services
        </a>
        <a href="testimonial.html" className="dropdown-item">
        Customer Support
        </a>
        <a href="404.html" className="dropdown-item">
        Linked Services
        </a>
        </div>
        </div>
        </div>
        <a className="btn btn-primary py-4 px-lg-5 d-none d-lg-block">
        <Link style={{"color":"white"}} to="/login">Login</Link>
        <i className="fa fa-arrow-right ms-3" />
        </a>
        </div>
        </>)        
      };               
        },1000);
        },[]);

        return(
        <>
        <Auth />
        {/* Topbar Start */}
        <div className="container-fluid bg-light p-0">
        <div className="row gx-0 d-none d-lg-flex">
        <div className="col-lg-7 px-5 text-start">
        <div className="h-100 d-inline-flex align-items-center py-3 me-4">
        <small className="fa fa-map-marker-alt text-primary me-2" />
        <small>Indore(M.P) INDIA</small>
        </div>
        <div className="h-100 d-inline-flex align-items-center py-3">
        <small className="far fa-clock text-primary me-2" />
        <small>Mon - Sun : 12.00 AM - 12.00 PM</small>
        </div>
        </div>
        <div className="col-lg-5 px-5 text-end">
        <div className="h-100 d-inline-flex align-items-center py-3 me-4">
        <small className="fa fa-phone-alt text-primary me-2" />
        <small>XXX XXX XXXX</small>
        </div>
        <div className="h-100 d-inline-flex align-items-center">
        <a className="btn btn-sm-square bg-white text-primary me-1" href="">
        <i className="fab fa-facebook-f" />
        </a>
        <a className="btn btn-sm-square bg-white text-primary me-1" href="">
        <i className="fab fa-twitter" />
        </a>
        <a className="btn btn-sm-square bg-white text-primary me-1" href="">
        <i className="fab fa-linkedin-in" />
        </a>
        <a className="btn btn-sm-square bg-white text-primary me-0" href="">
        <i className="fab fa-instagram" />
        </a>
        </div>
        </div>
        </div>
        </div>
        {/* Topbar End */}

        {/* Navbar Start */}
        <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0">
        <a href="index.html" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
        <h2 className="m-0 text-primary">ALL BIDDERS</h2>
        </a>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
        <span className="navbar-toggler-icon" />
        </button>
        {HeaderContent}
        </nav>
        {/* Navbar End */}
        </>
        );
}

export default Header;   