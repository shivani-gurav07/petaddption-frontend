import React, { useState } from "react";
import "./FindApet.css";
import "./FindApet.css"; 
import { FaHeart } from "react-icons/fa"; 
import DogDetails from '../components/DogDetails';
import { Route, Routes, Link } from "react-router-dom"; 


import petsData from '../Data/petsInfo';




export default function PetList() {
  const [filterType, setFilterType] = useState("All");
  const [likedPets, setLikedPets] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [selectedPetId, setSelectedPetId] = useState(null);



  const filteredPets =
    filterType === "All"
      ? petsData
      : petsData.filter((pet) => pet.type === filterType);

  const toggleLike = (petId) => {
    setLikedPets((prev) =>
      prev.includes(petId)
        ? prev.filter((id) => id !== petId)
        : [...prev, petId]
    );
  };


const openPopup = (petId) => {
  setSelectedPetId(petId);
  setIsPopupOpen(true);
};

const closePopup = () => {
  setIsPopupOpen(false);
  setSelectedPetId(null);
};



  return (
    <>
    
      <div className="pet-list-container">
        {/* Filter */}
        <div className="filter-bar">
          <label>Filter by Type: </label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Rabbit">Rabbit</option>
          </select>
        </div>

        {/* Pet Cards */}
        
        <div className="pet-grid">
            
          {filteredPets.map((pet, index) => (
            <div className="pet-card" key={pet.id}>
              {index < 4 && <div className="pinned">📌 Pinned</div>}
              <Link to={`/details/${pet.id}`}>
                <img src={pet.image} alt={pet.name} className="pet-image" />
              </Link>
              
              <h3>{pet.name}</h3>
              <p>{pet.age} years old</p>
              <p className="breed">{pet.breed}</p>
              <div className="location-like">
                <p className="location">📍 {pet.location}</p>
                <FaHeart
                  className="like-icon"
                  onClick={() => toggleLike(pet.id)}
                  style={{
                    color: likedPets.includes(pet.id) ? "red" : "gray",
                    cursor: "pointer",
                  }}
                />
              </div>


              {/* Buy Now button with popup */}
              <button className="buy-btn" onClick={() => openPopup(pet.id)}>
                   Buy Now
              </button>

            </div>


          ))}
        </div>
          


{isPopupOpen && (
  <div className="popup-overlay" onClick={closePopup}>
    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
      <h2>Product Owner</h2>
      <p>Here you can view the seller's details.</p>


      
      <Link to={`/details/${selectedPetId}`}>
  <button className="view-profile-btn">View Profile</button>
</Link>

      <button onClick={closePopup}>Close</button>
    </div>
  </div>
)}


      </div>




      {/* Route for Details */}
      <Routes>
        <Route path="/details/:id" element={<DogDetails />} />
      </Routes>



    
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







