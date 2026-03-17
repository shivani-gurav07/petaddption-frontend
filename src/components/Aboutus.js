// import React from "react";
// import image from '../asset/hand to pet.jpg';

// function About (){
//     return(
    // <>
    //    <img 
    //     src={image} 
    //     height={00} 
    //     width={1000} 
    //      style={{ marginLeft: "20px", marginRight: "20px" }} 
    // />
// {/* <>
//         </>
//     )
// } */}

// export default About;


import React from "react";
import image from "../asset/hand to pet1.jpg"; 
import pic from "../asset/god3.jpg";
import pic2 from "../asset/god3.jpg";

import green from '../asset/green heart.jpg';
import paw from '../asset/paw.jpeg';
import cup from '../asset/cup.png';
import { Link } from 'react-router-dom';
import "./About.css";

export default function Aboutus() {
  return (
    <div>

    
    <div className="aboutus-container">
      {/* Top image with text */}
      <div className="aboutus-banner">
        <img src={image} alt="About Us" className="aboutus-image" />
        <h1 className="aboutus-text">About Us</h1>
      </div>




      {/* Content section */}
      <div>
        
      </div>
      <section className="aboutus-wrapper">

      <div className="aboutus-left">
        {/* Content section */}
        <div className="aboutus-content">
          <h3>
            We're On a Mission To Support And Empower People To Responsibly
            Rehome Their Pets
          </h3>
        </div>

        <h5 className="text">Who we are, and why we created PetRehomer</h5>
          {/* Right side image */}
      <div className="aboutus-image">
        <img
          src={pic}
          
        //   alt="Pet Image"
        />
      </div>
      <br></br>

        <p className="details">
          PetRehomer has been set up by a group of animal lovers who are committed
          to ending pet homelessness and irresponsible rehoming practices. We're
          part of a registered UK charity so you can rest assured that we always
          prioritise pet welfare over profit.
        </p>

        <div className="info-section">
          <div className="info-box">
            <div className="icon-box">🏠</div>
            <div>
              <h4>3.7 million</h4>
              <p>
                pets from UK homes have been given up in the past year according
                to the PFMA.
              </p>
            </div>
          </div>

          <div className="info-box">
            <div className="icon-box">💚</div>
            <div>
              <h4>Lifestyle changes</h4>
              <p>
                Changes in living & work arrangements, plus financial obstacles,
                are major reasons for giving up pets.<br></br> Whatever your reasons, we
                are here for you.
              </p>
            </div>
          </div>
        </div>
      </div>

      
      
    
     
      {/* Right side image
      <div className="aboutus-image">
        <img
          src="/mnt/data/Screenshot 2025-11-23 184241.png"
          alt="Pet Image"
        />
      </div> */}

    </section>
    <h2> PetRehomer is here to help </h2>
    by creating a pet adoption community where people who want to adopt safely connect with people who need to rehome a dog, cat or rabbit.


    <section className="what-container">
      <div className="left-section">
        <div className="image-wrapper">
          <img
            src={pic2}
            // alt="Pets platform"
            className="main-image"
          />

          <span className="icon heart-icon">💚</span>
          <span className="icon star-icon">⭐</span>
          <span className="icon heart2-icon">💚</span>
        </div>
      </div>

      <div className="right-section">
        <h2>What We Do</h2>

        <p>
          We're a safer, more professional and ethical alternative to sites like
          Facebook, Preloved, Pets4Homes and Gumtree.
        </p>

        <p>
          Our platform connects potential adopters with people who need to
          rehome their pets, initially starting with the UK's most popular pets;
          dogs, cats and rabbits. This makes it easier for good people to adopt
          the right pet whilst maximising the chance of pets finding their
          forever home.
        </p>

        <p>
          We offer a non-judgmental service to rehomers and give them full
          control of the process. We're also helping to reduce the number of
          animals going into shelters. This frees up space and resources for the
          pets who have been abandoned, need immediate help or specialist care.
        </p>
      </div>
    </section>

    <div>
        <h1>Our values</h1>

        <div className="container mt-4">
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100">
            <img src={green}  height={200} className="card-img-top" alt="Dog 1" />
            <div className="card-body">
              <h5 className="card-title">Kind to Everyone</h5>
              <p className="card-text">
               <p>We believe that…</p> 
                <p>•  every pet deserves to be safe, loved, and respected</p>
                <p>•  people who are great candidates for adoption shouldn’t be put off by complicated processes or one-size-fits-all rules</p>
                <p> •  people who need to rehome their pets should be empowered to do so without being judged</p>
              </p>
              <p className="card-text">
                <small className="text-muted">Last updated 3 mins ago</small>
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img src={paw} height={200} width={100} className="card-img-top" alt="Dog 2" />
            <div className="card-body">
              <h5 className="card-title">Advocate Adoption</h5>
              <p className="card-text">
                <p>This value sits at the heart of everything we do.</p>
                    <p>Adoption reduces the demand for puppy farming, industrial-scale breeding, illegal pet imports, and other forms of exploitation and abuse.</p>
                    <p>We’re proud supporters of #AdoptDontShop.</p>
              </p>
              <p className="card-text">
                <small className="text-muted">Last updated 3 mins ago</small>
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img src={cup}  height={200} className="card-img-top" alt="Dog 3" />
            <div className="card-body">
              <h5 className="card-title">Responsible Rehoming</h5>
              <p className="card-text">
                <p>We’re champions of rehoming. But not at any cost.</p>
                <p>We believe in finding the right match between adopters and pets, not taking risks or rushing.</p>
                <p>We always prioritize pet welfare. And we offer a safer, more ethical and professional alternative to online marketplaces like Preloved, Pets4Homes, Facebook, and Gumtree.</p>
              </p>
              <p className="card-text">
                <small className="text-muted">Last updated 3 mins ago</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    
<br></br>
<br></br>
<br></br>

{/* Register */}
<div className="card mb-3 dark-green-card text-light">
  <div className="card-body dark-green-card">
    <div className="d-flex justify-content-between align-items-center px-5 flex-wrap">
      <div>
        <h1 className="card-title fw-bold p-4">Create Your Free Account Today</h1>
        <p className="card-text">
           Rehoming a dog, cat or rabbit is a better kind of pet adoption, in every way.

        </p>
      </div>
  <div>
    
      <Link
        to="/register"
        className="btn text-white fw-bold"
        style={{
          backgroundColor: '#64DD17',
          padding: '12px 24px',
          borderRadius: '8px',
          textDecoration: 'none'
        }}
      >
        REGISTER
      </Link>
  
</div>
  </div>
    </div>
    </div>
    

    </div>



       {/* footer */}


      <footer className="bg-secondary text-light pt-5 pb-4">
      <div className="container">
        <div className="row">

          {/* About Section */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">About PetRehomer</h5>
            <p>
              We’re reimagining how you can responsibly rehome and adopt pets in the UK.
              PetRehomer has been created by Charity Buddy, a registered animal welfare charity no. 1189284,
              that believes it is time to make pet rehoming and adoption better for pets, great for people,
              and safer for everyone.
            </p>
            <p>
              Together, we can responsibly rehome pets within the UK using a better, kinder adoption process.
            </p>
          </div>

          {/* Quick Links 1 */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>Frequently Asked Questions for Adopters</li>
              <li>Frequently Asked Questions for Rehomers</li>
              <li>Check If You're Ready To Adopt A Pet</li>
              <li>Register for a free PetRehomer Account</li>
              <li>Tips For Adopters</li>
              <li>Tips For Rehomers</li>
              <li>Testimonials from Adopters</li>
              <li>Testimonials from Rehomers</li>
              <li>About Us</li>
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>How it Works - Adopters</li>
              <li>How it Works - Rehomers</li>
              <li>Adoption Guidelines</li>
              <li>Giving up a Dog</li>
              <li>Giving up a Cat</li>
              <li>Giving up a Rabbit</li>
              <li>Pet Care Information</li>
              <li>Volunteer with Us</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Social Section */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Follow Us</h5>
            <div className="d-flex gap-3 fs-4">
              {/* <FaFacebookF /> */}
              {/* <FaTwitter /> */}
              {/* <FaInstagram /> */}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <hr className="border-light" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="mb-2 mb-md-0">
            <a href="#" className="text-light me-3">Donate</a>
            <a href="#" className="text-light me-3">Terms of Business</a>
            <a href="#" className="text-light me-3">Privacy Policy</a>
            <a href="#" className="text-light">Press Information</a>
          </div>
          <div className="text-light">
            © 2025 Copyright - PetRehomer
          </div>
        </div>
      </div>
    </footer>
      
    </div>
    
    </div>
  );
}
