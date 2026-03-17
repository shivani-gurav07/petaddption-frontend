import React from "react";
import pen from '../asset/Screenshot 2025-11-23 220322.png';
import './Volunteer.css'

const Volunteer = () => {
    return(

    <div>
        <div className="image">
             <img src={pen} />  
        </div>
       
    <div>
        <h1 className="text">Volunteer with Us</h1>
        <p className="text">
            As a registered animal welfare charity we rely on support from our highly motivated team of volunteers.<br></br> 
We are currently recruiting additional volunteers to join us, and if you'd like to play your part in helping pets find their safe, <br></br>
loving new home, please check out the <br></br>
opportunities below.
        </p>
        
         <div className="container my-5">
      <div className="row g-4">
        
        {/* Card 1 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/rehoming.png"
              className="icon-img mx-auto d-block"
              alt="Rehoming"
            />

            <h3 className="mt-3">Rehoming Coordinators</h3>

            <p className="text-muted">
              We speak to every pet owner about their pet, and every adopter about their home. 
              The rehoming coordinator supports the adoption process at every step of the way.
            </p>

            <p className="fw-semibold">
              We are currently seeking additional Rehoming Coordinators to join our team.
            </p>

            <p className="text-muted">
              For further details, click here and please register your interest via our volunteer database.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/homecheck.png"
              className="icon-img mx-auto d-block"
              alt="Home Checkers"
            />

            <h3 className="mt-3">Home Checkers</h3>

            <p className="text-muted">
              Every pet that is adopted through PetRehomer has a home check. 
              This can be in person or it can be done remotely.
            </p>

            <p className="fw-semibold">
              We are currently seeking additional remotely based home checkers to join our team.
            </p>

            <p className="text-muted">
              For further details, click here and please register your interest via our volunteer database.
            </p>
          </div>
        </div>

      </div>
    </div>


 <div className="container my-5">
      <div className="row g-4">
        
        {/* Card 3 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/rehoming.png"
              className="icon-img mx-auto d-block"
              alt="Rehoming"
            />

            <h3 className="mt-3">Full Stack Developer - Using Bubble.io</h3>

            <p className="text-muted">
              To enable us to operate nationally, we need a platform that is robust and agile. 
            </p>

            <p className="fw-semibold">
             If you have a background in Development coupled with experience of using Bubble.io (certified ideally), then we would love to hear from you.

            </p>

            <p className="text-muted">
              Our volunteer role is for ongoing support with flexible hours on an ad hoc basis.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/homecheck.png"
              className="icon-img mx-auto d-block"
              alt="Home Checkers"
            />

            <h3 className="mt-3">Algolia Specialist</h3>

            <p className="text-muted">
              We are seeking an Algolia Specialist to help us optimise our platform's search functionality.
            </p>

            <p className="fw-semibold">
              Our adopters need to be able to quickly identify suitable pets, so Algolia plays a key part in making this happen. 
            </p>

            <p className="text-muted">
              This is a technical role so volunteers must have sound Algolia expertise.
            </p>
          </div>
        </div>

      </div>
    </div>



 <div className="container my-5">
      <div className="row g-4">
        
        {/* Card 5 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/rehoming.png"
              className="icon-img mx-auto d-block"
              alt="Rehoming"
            />

            <h3 className="mt-3">Social Media Content Creators</h3>

            <p className="text-muted">
             We put a huge amount of effort into showcasing the pets on our website that are looking for new homes.
            </p>

            <p className="fw-semibold">
              We are currently seeking additional Social Media Content Creators to join our team.
            </p>

            <p className="text-muted">
              For further details, click here and please register your interest via our volunteer database.
            </p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4 text-center volunteer-card">
            <img
              src="/icons/homecheck.png"
              className="icon-img mx-auto d-block"
              alt="Home Checkers"
            />

            <h3 className="mt-3">Occasional Pet Transporters</h3>

            <p className="text-muted">
              On occasions, we need volunteers to help us transport pets. Although not a service we generally offer, there are times when we need to provide help.

            </p>

            <p className="fw-semibold">
              We are currently seeking additional Pet Transporters to join our team.

            </p>

            <p className="text-muted">
              For further details, click here and please register your interest via our volunteer database.
            </p>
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
export default Volunteer;