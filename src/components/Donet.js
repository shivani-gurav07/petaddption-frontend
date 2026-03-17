import React from "react";
import "./DonateBanner.css";
import dogImage from '../asset/dog1.jpg';

import nurseImg from '../asset/nurse.jpeg';
import icon1 from '../asset/green heart.jpg'
import icon2 from '../asset/star.jpeg';
import icon3 from '../asset/leaf.jpeg';
import icon4 from '../asset/dog9.jpg';

const DonateBanner = () => {
  return (
    <div>

   
    <div className="donate-banner">
      <div className="donate-text">
        <h1>Donate to Our Neuter Fund</h1>
      </div>

      <div className="donate-image">
        <img src={dogImage} />
      </div>



    </div>


  <br></br>  
<section className="neuter-wrapper">
      <div className="neuter-left">

        <h2>Help us to neuter the UK's pets!</h2>
        <br></br>
        <p>Maybe the time isn't right for you to adopt a pet, however you can help in another way.</p>
        <p>
            Every year thousands of dogs, cats and rabbits are brought into this world through accidental<br></br> litters, yet we know we don't have enough homes for them!
        </p>
        <br></br>
        <h1>We don't want to turn away un-neutered pets at PetRehomer</h1>

        <p>
          We know that in an ideal world pets should be neutered before being rehomed.
          But this is real life, and at PetRehomer we want to help adoptable family
          pets to find their ideal, responsible adopter.
        </p>

        <p>
          We also recognise that this is an additional cost for an adopter so we have
          created our Neuter Fund to help the PetRehomer adopters do the right thing.
        </p>

        <p>
          This is only the start of our journey, but with your help, we hope we can
          make a positive difference to many of the UK's dogs, cats and rabbits!
        </p>

        <p>
          PetRehomer is the rehoming service provided by Charity Buddy.
          We are a registered charity in England no. 1189284.
        </p>
        <p>
            If you'd like to help, you can make a donation using the button below,
             or click here to JOIN OUR LOTTERY. All proceeds from ticket sales and 
             donations will be used to help fund neutering procedures!
        </p>

        <button className="nav-link fw-bold text-success"
        style={{
          backgroundColor: '#64DD17',
          padding: '12px 24px',
          borderRadius: '8px',
          textDecoration: 'none'
        }}>Donate Now</button>
      </div>

      <div className="neuter-right">
        <div className="nurse-frame">
          <img src={nurseImg} alt="Nurse" />
        </div>

        <img src={icon1} className="icon icon1" alt="" />
        <img src={icon2} className="icon icon2" alt="" />
        <img src={icon3} className="icon icon3" alt="" />
      </div>
    </section>




     <div className="how-container">
      {/* Left Side Images */}
      <div className="how-left">
        <div className="photo-frame">
          <img src={icon4}  />
        </div>

        <div className="sketch-icons">
          <span className="heart">💚</span>
          <span className="star">⭐</span>
          <span className="circle">🌀</span>
        </div>
      </div>

      {/* Right Text */}
      <div className="how-right">
        <h1>How will it work?</h1>

        <p>
          If you adopt a pet through the PetRehomer service that has not been
          neutered, we may be able to help towards the cost.
        </p>

        <p>
          <strong>Before you book your pet's neutering</strong>, please read our
          Terms and Conditions which explains the process in more detail.
          Applications for support must be made within 60 days of adopting
          through our service.
        </p>

        <p>
          If our fund allows (it is constantly changing!), we will reimburse a
          proportion of the cost to you after the procedure has been carried out
          by a qualified vet at a UK veterinary practice.
        </p>

        <p>
          Every situation is considered on a case by case basis (subject to our
          Terms and Conditions), and we promise to help where we can.
        </p>

        <p>
          If you would like to request our help, please use this link to{" "}
          <a href="#">contact us with details</a>.
        </p>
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
    
  );
};

export default DonateBanner;
