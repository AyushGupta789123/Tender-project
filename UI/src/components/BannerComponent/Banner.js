import './Banner.css';
import { useState , useEffect } from 'react';

function Banner()
{
    const [ BannerContent , setBannerContent ] = useState();
    useEffect(()=>{
     setInterval(()=>{
     if(localStorage.getItem("token")!=undefined)
     {
       setBannerContent(<></>);
     }
     else
     {
       setBannerContent(<>
      <div class="container-fluid p-0">
        <div id="header-carousel" class="carousel slide carousel-fade" data-bs-ride="carousel">
          <div class="carousel-inner">
              <div class="carousel-item active">
                  <img class="w-100" src="./assets/img/banner1.jpeg" height="500" width="1366" alt="Image" />
                  <div class="carousel-caption d-flex flex-column align-items-center justify-content-center">
                      <div class="p-3" style={{"max-width":"900px"}} >
                      <h1 class="display-3 text-white animated slideInDown mb-4">Solution For Bidders</h1>
                          <p class="fs-5 fw-medium text-white mb-4 pb-2">We provide best solution for your buisness.</p>
                          <a href="" class="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Get Quote</a>
                          <a href="" class="btn btn-secondary py-md-3 px-md-5 animated slideInRight">Contact Us</a>
                      </div>
                  </div>
              </div>
              <div class="carousel-item">
                  <img class="w-100" src="./assets/img/banner2.jpeg" height="500" width="1366" alt="Image" />
                  <div class="carousel-caption d-flex flex-column align-items-center justify-content-center">
                      <div class="p-3" style={{"max-width":"900px"}}>
                      <h1 class="display-3 text-white animated slideInDown mb-4">Solution For Bidders</h1>
                          <p class="fs-5 fw-medium text-White mb-4 pb-2">We provide best solution for your buisness.</p>
                          <a href="" class="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Get Quote</a>
                          <a href="" class="btn btn-secondary py-md-3 px-md-5 animated slideInRight">Contact Us</a>
                      </div>
                  </div>
              </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#header-carousel"
              data-bs-slide="prev">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#header-carousel"
              data-bs-slide="next">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
          </button>
      </div>
  </div>
     </>);
     
    }
},1000);
},[]);

 return(
     <>
     {BannerContent}
     </> 
    
     ) 
}

export default Banner;