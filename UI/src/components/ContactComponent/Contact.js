import './Contact.css';
import { useState , useEffect } from 'react';

function Contact()
{
  return(
    <>
     {/* Content Start */}
     <div className="container-fluid bg-light overflow-hidden my-5 px-lg-0">
        <div className="container about px-lg-0">
          <div className="row g-0 mx-lg-0">
            <div className="col-lg-6 ps-lg-0" style={{ minHeight: 400 }}>
              <div className="position-relative h-100">
                <img
                  className="position-absolute img-fluid w-100 h-100"
                  src="./assets/img/Banner4.jpeg"
                  style={{ objectFit: "cover" }}
                  alt=""
                />
              </div>
            </div>
            <div
              className="col-lg-6 about-text py-5 wow fadeIn"
              data-wow-delay="0.5s"
            >
              <div className="p-lg-5 pe-lg-0">
                <div className="section-title text-start">
                  <h1 className="display-5 mb-4">Welcome to ALL BIDDERS</h1>
                  <h2>Contact Page</h2>
                </div>
                <p className="mb-4 pb-2">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
                  quos molestiae consectetur! Ipsam inventore esse officiis
                  voluptate consequatur excepturi sed, rerum porro neque quisquam
                  cum molestiae temporibus tempora veniam nihil placeat, et
                  dignissimos ipsum voluptatem vitae illum deserunt natus
                  distinctio. Dolorum, saepe fuga quibusdam ducimus modi nam iusto
                  eos enim molestiae vitae officia fugiat eum ex assumenda sequi
                  itaque delectus hic facere magni magnam officiis dolores rem. Sit
                  incidunt nam fugiat nihil facere et rerum, vero nobis consectetur
                  corporis sunt, rem aut nisi alias quidem sapiente fugit illum! Ad
                  molestiae nisi reprehenderit, sit reiciendis atque blanditiis
                  animi ut iusto esse!
                </p>
              </div>
              <a href="" className="btn btn-primary py-3 px-5">
                Explore More
              </a>
            </div>
          </div>
        </div>
      </div>
  {/* Content End */}
    </>
  )
}

export default Contact;