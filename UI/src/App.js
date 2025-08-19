import './App.css';
import { Route , Routes } from 'react-router-dom';

import Header from './components/HeaderComponent/Header.js';
import Home from './components/HomeComponent/Home.js';
import Banner from './components/BannerComponent/Banner.js';
import Footer from './components/FooterComponent/Footer.js';
import About from './components/AboutComponent/About.js';
import Contact from './components/ContactComponent/Contact.js';
import Service from './components/ServiceComponent/Service.js';
import Register from './components/RegisterComponent/Register.js';
import Login from './components/LoginComponent/Login.js';
import Feature from './components/FeatureComponent/Feature.js';
import Adminhome from './components/Adminhome Component/Adminhome.js';
import Userhome from './components/Userhome Component/Userhome.js';
import Logout from './components/LogoutComponent/Logout.js';
import Manageusers from './components/ManageusersComponent/Manageusers.js';
import CPAdmin from './components/CPAdminComponent/CPAdmin.js';
import EPAdmin from './components/EPAdminComponent/EPAdmin.js';
import CPUser from './components/CPUserComponent/CPUser.js';
import EPUser from './components/EPUserComponent/EPUser.js';
import AddCategory from './components/AddCategoryComponent/AddCategory.js';
import AddSubCategory from './components/AddSubCategoryComponent/AddSubCategory.js';
import ViewCategory from './components/ViewCategoryComponent/ViewCategory.js';
import ViewSubCategory from './components/ViewSubCategoryComponent/ViewSubCategory.js';
import AddTender from './components/AddTenderComponent/AddTender.js';
import ViewProduct from './components/ViewProductComponent/ViewProduct.js';
import BidProduct from './components/BidProductComponent/BidProduct.js';
import ViewBidProduct from './components/ViewBidProductDetailComponent/ViewBidProduct.js';
import ViewBid from './components/ViewBidComponent/ViewBid.js';
import VerifyUser from './components/VerifyUserComponent/VerifyUser.js';

function App() {

  return (
      <>      

      <Header/>   

      <Banner/>
          
      <Routes>
            <Route path='/' element={<Home />} ></Route>
            <Route path='/about' element={<About />} ></Route>
            <Route path='/contact' element={<Contact />} ></Route> 
            {/* <Route path='/service' element={<Service />} ></Route> */}
            <Route path='/register' element={<Register />} ></Route> 
            <Route path='/login' element={<Login />} ></Route>
            <Route path='/admin' element={<Adminhome />} ></Route>
            <Route path='/manageusers' element={<Manageusers />} ></Route>
            <Route path='/addcategory' element={<AddCategory />} ></Route>
            <Route path='/addsubcategory' element={<AddSubCategory />} ></Route>
            <Route path='/cpadmin' element={<CPAdmin />} ></Route>
            <Route path='/epadmin' element={<EPAdmin />} ></Route>
            <Route path='/cpuser' element={<CPUser />} ></Route>
            <Route path='/epuser' element={<EPUser />} ></Route>
            <Route path='/user' element={<Userhome />} ></Route>
            <Route path='/logout' element={<Logout />} ></Route>
            <Route path='/viewcategory' element={<ViewCategory />}></Route>
            <Route path='/viewsc/:catnm' element={<ViewSubCategory />}></Route>
            <Route path='/addtender' element={<AddTender />}></Route>
            <Route path='/viewp/:subcatnm' element={<ViewProduct />}></Route>
            <Route path='/bidp/:_id' element={<BidProduct />}></Route>
            <Route path='/viewbidp' element={<ViewBidProduct />}></Route>
            <Route path='/viewbid/:_id' element={<ViewBid />}></Route>
            <Route path='/verify/:email' element={<VerifyUser />}></Route>

            
            
        </Routes>
          {/*<Feature/>*/}

          <Footer/>
      </>

   );
}

export default App;
