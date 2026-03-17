import React from "react";
import petsData from '../Data/petsInfo'
import img from '../asset/dog1.jpg'
import user from './Userinfo'

import { useParams, Link } from "react-router-dom";


const DogDetails = () => {
  const { id } = useParams(); 

  // Find the pet by ID
  const pet = petsData.find((p) => p.id === parseInt(id));

  if (!pet) {
    return <h2>Pet not found</h2>;
  }

  return (
<div>
<div
  className="pet-details-wrapper"
  style={{
    display: "flex",
    gap: "40px",
    padding: "20px",
    alignItems: "flex-start",
  }}
>
  {/* LEFT SIDE – PET DETAILS */}
  <div className="pet-details-page" style={{ flex: 1 }}>
    <img
      src={pet.image}
      alt={pet.name}
      style={{ width: "300px", borderRadius: "10px" }}
    />

    <h1>{pet.name}</h1>
    <p><strong>Age:</strong> {pet.age} years</p>
    <p><strong>Breed:</strong> {pet.breed}</p>
    <p><strong>Location:</strong> {pet.location}</p>
    <p><strong>Type:</strong> {pet.type}</p>
    <p><strong>Description:</strong> {pet.description}</p>
    <p><strong>Traits:</strong> {pet.traits}</p>

    {pet.health && (
      <div>
        <p><strong>Vaccinated:</strong> {pet.health.vaccinated ? "Yes" : "No"}</p>
        <p><strong>Neutered:</strong> {pet.health.neutered ? "Yes" : "No"}</p>
        <p><strong>Microchipped:</strong> {pet.health.microchipped ? "Yes" : "No"}</p>
      </div>
    )}

    <p><strong>Adoption Fee:</strong> {pet.adoptionFee}</p>

    <Link to="/FindApet">
      <button style={{ marginTop: "20px" }}>⬅ Back to Pets</button>
    </Link>
  </div>

  {/* RIGHT SIDE – REGISTER FORM */}
  <div
    className="register-form-container"
    style={{
      flex: 1,
      maxWidth: "400px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
    }}
  >
    {/* <h1>REGISTER & APPLY</h1>
    <form>
      <div className="input-group">
        <input type="email" placeholder="Email" required />
      </div>

      <div className="input-group">
        <input type="password" placeholder="Password" required />
      </div>

      <div className="input-group split" style={{ display: "flex", gap: "10px" }}>
        <input type="text" placeholder="First Name" required />
        <input type="text" placeholder="Last Name" required />
      </div>

      <label className="checkbox">
        <input type="checkbox" required /> I have read and agree to the{" "}
        <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
      </label>


      <button type="submit" className="register-btn">
            <Link to="Userinfo.js">

        REGISTER    </Link>

      </button>
    </form> */}



      <h1>REGISTER & APPLY</h1>

<form>
  <div className="input-group">
    <input type="email" placeholder="Email" required />
  </div>

  <div className="input-group">
    <input type="password" placeholder="Password" required />
  </div>

  <div
    className="input-group split"
    style={{ display: "flex", gap: "10px" }}
  >
    <input type="text" placeholder="First Name" required />
    <input type="text" placeholder="Last Name" required />
  </div>
 {/* CLEAR button */}
  <button type="reset" className="register-btn">
    CLEAR
  </button>

  <label className="checkbox">
    <input type="checkbox" required /> I have read and agree to the{" "}
    <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
  </label>

  {/* REGISTER button */}

{/* <Route path="/userinfo" element={<Userinfo />} /> */}
<Link to="/userinfo"> <button type="submit" required className="register-btn">
    REGISTER
  </button></Link>


{/* 


  <Link to="/Userinfo.js">
  <button type="submit" className="register-btn">
    REGISTER
  </button></Link> */}
</form>
 




    {/* <p className="login-text">
      Already have an account? <a href="#">Login</a>
    </p>
                <button type="submit" className="register-btn">Clear</button> */}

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

export default  DogDetails;



