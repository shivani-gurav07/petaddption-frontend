import React from "react";
import Dog from '../asset/download.jpeg';
// import searchIcon from '../assets/search-icon.png';
// import pawIcon from '../assets/paw-icon.png';
import './Home.css';
import green from '../asset/green heart.jpg';
import paw from '../asset/paw.jpeg';
import cup from '../asset/cup.png';
// import register from "./register";
import { Link } from 'react-router-dom';
import hd from '../asset/homepet.jpg';


function Hom() {
  return (
    <>
   
      <div className="d-flex justify-content-end">
          <div className="cards-wrapper">
        <div className="adoption-card green-card">
          {/* <img src={searchIcon} alt="Search Icon" className="card-icon" /> */}
          <div className="card-content">
            <h3>I want to adopt a pet</h3>
            <p>Search the available dogs, cats, and rabbits, listed on PetRehomer</p>
          </div>
        </div>

        <div className="adoption-card dark-green-card">
          {/* <img src={paw} height={200} alt="Paw Icon" className="card-icon" /> */}
          <div className="card-content">
            <h3>I need to rehome my pet</h3>
            <p>Start the process. Our charity supports you through your rehoming journey</p>
          </div>
        </div>
      </div>
        <img src={hd} height={500} alt="Dog" />
      </div>

    <br></br>
    <h1 className="text-center">Why Choose PetRehomer?</h1>     
    <br></br>
    <h5 className="text-center">Because we enable direct pet adoption, from one good home to another.</h5>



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
        <h1 className="card-title fw-bold p-4">Register For a PetRehomer Account</h1>
        <p className="card-text">
          Create your account, and get ready to connect safely with thousands of adopters and pet rehomers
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
    
   

    <br></br>
    <br></br> 
    <h1 className="text-center">Straightforward Pet Rehoming And Adoption</h1>
    <br></br>
    
    <p className="ms-4">PetRehomer is a new service that combines great technology with real people supporting you behind the scenes. Our service connects potential adopters with people who <br></br> need
      to rehome their pets. This makes it easier for good people to adopt the right pet whilst maximising the chance of pets finding their forever home.</p>
    {/* <br></br> */}

    <p className="ms-4">Our charity offers a non-judgmental service to rehomers and gives them full, yet guided, control of the process.</p>
    {/* <br></br> */}
    <p className="ms-4"> We're also helping to reduce the number of pets going into shelters. This frees up space and resources for the pets who have been abandoned, need immediate help or<br></br>  specialist care.</p>
    
    



    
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




    </>


  );
}

export default Hom;
