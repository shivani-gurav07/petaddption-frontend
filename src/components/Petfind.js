import React, { useState } from "react";
import "./Pet.css";
import "./Pet.css"; 

export default function Petfind() {
  const [selectedPet, setSelectedPet] = useState("");
  const [bondedPair, setBondedPair] = useState("No");
  const [reason, setReason] = useState("");

  const pets = [
    { id: "dog", name: "Dog", icon: "🐶" },
    { id: "cat", name: "Cat", icon: "🐱" },
    { id: "rabbit", name: "Rabbit", icon: "🐇" },
  ];

  const reasons = [
    "Behavioural Issues",
    "Busy Schedule",
    "Change in Family Circumstances",
    "Does not get along with another Pet",
    "Fostered",
    "Found or Abandoned",
    "Human Health Issue (e.g. allergy, sickness)",
    "Infant, young children or pregnancy",
    "Landlord permission issue",
    "Ongoing costs (e.g. lost job)",
    "Pet Medical expenses (e.g. vet procedure)",
  ];
  
  const reason1 =[
    "Less than 1 month",
    "1 month",
    "2 months",
    "Until a home is found",
  ];

  const reason2 =[
    "England",
    "Wales",
    "Scotland",
    "Northern Ireland",
    "Republic of Ireland",
    "Outside of the UK and Ireland",
  ]

  const reason3 =[
    "I am over 18 years old",
    "I am under 18 years old",
  ]
  return (

    <div>
    <div className="step-container">
      {/* Step Heading */}
      <h1 className="text-start mt-3 me-3">Step 1: The Basics</h1>
      <br />

      {/* Question 1 */}
      <h2 className="question text-start mt-3 me-3">
        What type of pet are you rehoming?<span className="required">*</span>
      </h2>

      {/* Pet Options */}
      <div className="pet-options">
        {pets.map((pet) => (
          <label
            key={pet.id}
            className={`pet-card ${selectedPet === pet.id ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="petType"
              value={pet.id}
              checked={selectedPet === pet.id}
              onChange={() => setSelectedPet(pet.id)}
            />
            <div className="pet-icon">{pet.icon}</div>
            <div className="pet-name">{pet.name}</div>
          </label>
        ))}
      </div>

      <p className="note">
        We currently only find adopters for dogs, cats and rabbits
      </p>

      {/* Question 2 */}
      <h2 className="text-start mt-3 me-3">Are you rehoming a bonded pair?*</h2><span className="required">*</span>
      <div className="yes-no-container">
        <label>
          <input
            type="radio"
            name="bondedPair"
            value="No"
            checked={bondedPair === "No"}
            onChange={(e) => setBondedPair(e.target.value)}
          />
          No
        </label>

        <label>
          <input
            type="radio"
            name="bondedPair"
            value="Yes"
            checked={bondedPair === "Yes"}
            onChange={(e) => setBondedPair(e.target.value)}
          />
          Yes
        </label>
      </div>

      {/* Question 3 */}
      <h3 className="text-start mt-3 me-3">
        Why do you need to rehome your pet?<span className="required">*</span>
      </h3>
      <div className="reason-container">
        {reasons.map((item, index) => (
          <label
            key={index}
            className={`reason-option ${reason === item ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="reason"
              value={item}
              checked={reason === item}
              onChange={(e) => setReason(e.target.value)}
            />
            {item}
          </label>
        ))}
      </div>


     {/* Question 4 */}
      <h3 className="text-start mt-3 me-3">
        How long are you able to keep your pet/s while we help find a suitable new home?<span className="required">*</span>
      </h3>
      <div className="reason-container">
        {reason1.map((item, index) => (
          <label
            key={index}
            className={`reason-option ${reason === item ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="reason"
              value={item}
              checked={reason === item}
              onChange={(e) => setReason(e.target.value)}
            />
            {item}
          </label>
        ))}
      </div>
      <h6>To list your pet with us, you need to be able to keep your pet for a minimum of one month. We cannot deal with emergency rehoming. </h6>



         {/* Question 5 */}
      <h3 className="text-start mt-3 me-3">
      Where are you currently based?<span className="required">*</span>
      </h3>
      <div className="reason-container">
        {reason2.map((item, index) => (
          <label
            key={index}
            className={`reason-option ${reason === item ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="reason"
              value={item}
              checked={reason === item}
              onChange={(e) => setReason(e.target.value)}
            />
            {item}
          </label>
        ))}
      </div>
    
      
      {/* Question 5 */}
      <h3 className="text-start mt-3 me-3">
      Please confirm if you are over 18 years old?<span className="required">*</span>
      </h3>
      <div className="reason-container">
        {reason3.map((item, index) => (
          <label
            key={index}
            className={`reason-option ${reason === item ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="reason"
              value={item}
              checked={reason === item}
              onChange={(e) => setReason(e.target.value)}
            />
            {item}
          </label>
        ))}
        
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
}
