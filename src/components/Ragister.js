// import React, { useState } from "react";
// import "./Register.css"; 
// import Petfind from './Petfind';


// import Dogg from '../asset/dog1.jpg'
// import { Route, Routes, Link } from "react-router-dom"; 


// export default function  Register() {
//   const [show, setShow] = useState(false);
//   const [popupType, setPopupType] = useState(""); 
//   const [showBeforeStart, setShowBeforeStart] = useState(false); // for second card popup

//   const openPopup = (type) => {
//     setPopupType(type);
//     setShow(true);
//   };


import React, { useState } from "react";
import "./Register.css";
import Petfind from "./Petfind";
import Dogg from "../asset/dog1.jpg";
import { Route, Routes, Link } from "react-router-dom";

export default function Register() {

  const [show, setShow] = useState(false);
const [popupType, setPopupType] = useState("");
const [showBeforeStart, setShowBeforeStart] = useState(false);

const [formData, setFormData] = useState({
  email: "",
  password: "",
  firstname: "",
  lastname: ""
});

const openPopup = (type) => {
  setPopupType(type);
  setShow(true);
};

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Separate payload
   const payload = {
    email: formData.email.trim(),
    password: formData.password.trim(),
    firstname: formData.firstname.trim(),
    lastname: formData.lastname.trim()
  };

    console.log("Payload:", payload); // 🔍 check in console

    try {
      const response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload) // ✅ send payload
      });

      const data = await response.json();
      alert(data.message);

    } catch (error) {
      console.error("Error:", error);
    }
  };
  
  return (
    <>
    <div className="register-container">
      <h1>Register a new account</h1>
      <p>
        Whether you are looking to find a suitable pet to adopt, or you need to
        rehome your pet, you'll need to set up your account. By completing this
        process, you're able to share the details of either your pet, if you're
        the rehom­er, or the type of home you'll be offering, if you're an
        adopter.
      </p>
      <p>
        Completing this now will save you valuable time when you are ready to
        proceed.
      </p>
      <p>
        We suggest you provide as much information as possible to enable the
        other person to make an informed decision about you. If you are a
        rehom­er, you may want to have a look at our useful tips for rehomers.
      </p>

      {/* Cards */}
      <div className="register-options">
        {/* Adopter card */}
        <div className="register-card" onClick={() => openPopup("Adopter")}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
            alt="Adopter"
            className="register-img"
          />
          <h2>Register as an Adopter</h2>
        </div>

        {/* Rehome card triggers BeforeYouStart */}
        <div
          className="register-card"
          onClick={() => setShowBeforeStart(true)}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
            alt="Rehome"
            className="register-img"
          />
          <h2>Find a New Home for My Pet</h2>
        </div>
      </div>





      {/* Adopter Popup */}
      {show && (
        <div className="popup-overlay">
          <div className="popup-container">
            {/* Left Section */}
            <div className="popup-left">
              <div className="green-frame">
                <img src={Dogg} alt="Dog" height={100}
                />
                <p className="img-caption">Log in or register</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="popup-right">
              <button className="close-btn" onClick={() => setShow(false)}>
                ✕
              </button>
              <h2>
                {popupType === "Adopter"
                  ? "Register as an Adopter"
                  : "Find a New Home for My Pet"}
              </h2>

      <form onSubmit={handleSubmit}>
        

  <div className="input-group">
    <input
      type="email"
      name="email"
      placeholder="Email"
      value={formData.email}
      onChange={handleChange}
      required
    />
  </div>

  <div className="input-group">
    <input
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={handleChange}
      required
    />
  </div>

  <div className="input-group split">
    <input
      type="text"
      name="firstname"
      placeholder="First Name"
      value={formData.firstname}
      onChange={handleChange}
      required
    />

    <input
      type="text"
      name="lastname"
      placeholder="Last Name"
      value={formData.lastname}
      onChange={handleChange}
      required
    />
  </div>

  <button type="reset" className="register-btn">
    CLEAR
  </button>

  <label className="checkbox">
    <input type="checkbox" required />
    I have read and agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
  </label>

  <button type="submit" className="register-btn">
    REGISTER
  </button>

</form>

              <p className="login-text">
                Already have an account? <a href="#">Login</a>
              </p>
            </div>
          </div>
        </div>
        
      )}

      {/* BeforeYouStart Popup for second card */}
      {showBeforeStart && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Before you start...</h2>
            <p>
              Please make sure you’ve read and agree to these points before you create a listing.
            </p>
            <ol>
              <li>
                You won’t get paid for your pet but it is free to list them with our Charity.
              </li>
              <li>
                We can't help with emergency rehoming.You  will need to be able to keep your pet
                for at least 4–6 weeks minimum before rehoming.
              </li>
              <li>
               All listings are subject to approval by the PetRehomer team. We’ll check your pet’s profile
                thoroughly before posting.
              </li>
              <li>
                If your listing does not provide a detailed description including 4 x good quality photos, we will reject it.
              </li>
              <li>
                We are NOT a rescue centre — we help you find a suitable adopter.
              </li>
              <li>
                We ONLY support rehoming of pets living in the UK.
              </li>
              <li>
                To help keep everyone safe ,we monitor messages between rehomers and adopters.
              </li>
              <li>
                Before you list your pet, see our{" "}
                <a href="#tips">Tips for Rehomers</a>.
              </li>
            </ol>

            <button
              className="continue-btn"
              onClick={() => setShowBeforeStart(false)}
            >
                <Link to="/Pet">Continue</Link>
            </button>
          </div>
        </div>
      )}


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
    </>
  );
}

