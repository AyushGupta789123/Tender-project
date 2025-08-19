import './Feature.css';

function Feature()
{
  return(
    <>
    
    <div className="container-fluid bg-light overflow-hidden my-5 px-lg-0">
      <div className="container feature px-lg-0">
        <div className="row g-0 mx-lg-0">
          <div
            className="col-lg-6 feature-text py-5 wow fadeIn"
            data-wow-delay="0.5s"
          >
            <div className="p-lg-5 ps-lg-0">
              <div className="section-title text-start">
                <h1 className="display-5 mb-4">Why Choose Us</h1>
              </div>
              <p className="mb-4 pb-2">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
                repudiandae doloribus ex porro id nulla magni esse quam? Eos
                inventore officiis accusamus facilis minima fuga, esse quam
                dolores, assumenda recusandae cumque ipsum. Perspiciatis
                exercitationem reiciendis temporibus repellat adipisci illum
                tempora voluptate fuga, rem eaque sequi modi laudantium asperiores
                nobis reprehenderit!
              </p>
              <div className="row g-4">
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div
                      className="d-flex flex-shrink-0 align-items-center justify-content-center bg-white"
                      style={{ width: 60, height: 60 }}
                    >
                      <i className="fa fa-check fa-2x text-primary" />
                    </div>
                    <div className="ms-4">
                      <p className="mb-2">Quality</p>
                      <h5 className="mb-0">Services</h5>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div
                      className="d-flex flex-shrink-0 align-items-center justify-content-center bg-white"
                      style={{ width: 60, height: 60 }}
                    >
                      <i className="fa fa-user-check fa-2x text-primary" />
                    </div>
                    <div className="ms-4">
                      <p className="mb-2">Creative</p>
                      <h5 className="mb-0">Designers</h5>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div
                      className="d-flex flex-shrink-0 align-items-center justify-content-center bg-white"
                      style={{ width: 60, height: 60 }}
                    >
                      <i className="fa fa-drafting-compass fa-2x text-primary" />
                    </div>
                    <div className="ms-4">
                      <p className="mb-2">Free</p>
                      <h5 className="mb-0">Consultation</h5>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div
                      className="d-flex flex-shrink-0 align-items-center justify-content-center bg-white"
                      style={{ width: 60, height: 60 }}
                    >
                      <i className="fa fa-headphones fa-2x text-primary" />
                    </div>
                    <div className="ms-4">
                      <p className="mb-2">Customer</p>
                      <h5 className="mb-0">Support</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 pe-lg-0" style={{ minHeight: 400 }}>
            <div className="position-relative h-100">
              <img
                className="position-absolute img-fluid w-100 h-100"
                src="./assets/img/image4.jpg"
                style={{ objectFit: "cover" }}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
   

    
  )  
   
}

export default Feature;