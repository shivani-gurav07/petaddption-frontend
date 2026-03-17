import React from "react";
import "./Userinfo.css";

function Userinfo() {
  return (

    <div>

    
    <div className="adopter-account-page">
      <div className="account-header">
        <h1>
          <span className="username"></span>'s Adopter Account
        </h1>

        {/* <div className="account-tabs">
          <span className="active">Edit Profile</span>
          <span>My Profile</span>
          <span>My Enquiries</span>
          <span>My Favourites</span>
          <span>My Saved Searches</span>
        </div> */}
      </div>

      <div className="info-card">
        <h2>My Profile</h2>

        <p>
          This information is vital when enquiring about a pet. Populating it now
          will allow the pet's current owner to find out about the type of home
          that you are offering.
        </p>

        <p className="note">
          Please note, <strong>ALL of the following sections must be completed</strong> in
          order to apply for a pet.
        </p>

        <h3>
          Address Details <span className="required">*</span>
        </h3>

        <form className="address-form">
          <div className="form-row">
            <div className="form-group">
              <label>Address line 1</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Address line 2</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Postcode</label>
              <input type="text" />
            </div>

            

            
            
          </div>
          
        </form>

        
        <form className="address-form">
         

          <div className="form-row">
            <div className="form-group">
              <label>Landline</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Mobile No</label>
              <input type="text" />
            </div>



            
            
          </div>
          
        </form>  
                  <div className="checkbox-row">
  <label>
    <input type="checkbox" />
    &nbsp;I am over 18 years old.
  </label>
</div>

      </div>




<div class="container my-5">
  <h3 class="mb-4 fw-bold">Who lives at home?</h3>

  <form>
    {/* <!-- Row 1 --> */}
    <div class="row mb-4">
      <div class="col-md-4">
        <label class="form-label fw-semibold">
          Number of adults <span class="text-danger">*</span>
        </label>
        <input type="number" class="form-control" placeholder="Type here..." required></input>
      </div>

      <div class="col-md-4">
        <label class="form-label fw-semibold">
          Number of children <span class="text-danger">*</span>
        </label>
        <input type="number" class="form-control" placeholder="Type here..." required></input>
      </div>

      <div class="col-md-4">
        <label class="form-label fw-semibold">
          Age of youngest child <span class="text-danger">*</span>
        </label>
        <input type="number" class="form-control" placeholder="Enter Youngest Child's Age" required></input>
      </div>
    </div>

    {/* <!-- Visiting children --> */}
    <div class="mb-4">
      <label class="form-label fw-semibold">
        Any visiting children <span class="text-danger">*</span>
      </label>
      <select class="form-select" required>
        <option value="">Choose an option...</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </div>

    {/* <!-- Row 2 --> */}
    <div class="row mb-4">
      <div class="col-md-6">
        <label class="form-label fw-semibold">
          Do you have any flatmates or lodgers? <span class="text-danger">*</span>
        </label>
        <select class="form-select" required>
          <option value="">Choose an option...</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">
          Does anyone in the household have any allergies to pets? <span class="text-danger">*</span>
        </label>
        <select class="form-select" required>
          <option value="">Choose an option...</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>
    </div>

    {/* <!-- Pets --> */}
    <div class="mb-4">
      <label class="form-label fw-semibold">
        Do you have any pets in your home currently? <span class="text-danger">*</span>
      </label>
      <div class="d-flex gap-4 mt-2">
        <div class="form-check">
          <input class="form-check-input" type="radio" name="pets" id="petsYes" required></input>
          <label class="form-check-label" for="petsYes">Yes</label>
        </div>

        <div class="form-check">
          <input class="form-check-input" type="radio" name="pets" id="petsNo"></input>
          <label class="form-check-label" for="petsNo">No</label>
        </div>
      </div>
    </div>

  </form>
</div>

<br></br>



          <div class="row row-cols-1 row-cols-md-2 g-4">
  <div class="col">
    <div class="card">
      {/* <img src="..." class="card-img-top" alt="..."> */}
      <div class="card-body">
        <h5 class="card-title">About Your Home</h5><b>Household Status</b>
        <p class="card-text">
        <label>
  <textarea
    placeholder="Type here....."
    rows="2"
    cols="60"
  ></textarea>
</label>

          <p class="card-text"><b>Garden</b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>


<p className="card-text"><b>Who lives here?</b></p>

<div className="adult-row">
  <label>
    <span className="adult-label">Adult:</span>
    <textarea
      placeholder="....."
      rows="1"
      cols="60"
    ></textarea>
  </label>
</div><br></br>

<div className="adult-row">
  <label>
    <span className="adult-label">children:</span>
    <textarea
      placeholder="....."
      rows="1"
      cols="60"
    ></textarea>
  </label>
</div><br></br>


<div className="adult-row">
  <label>
    <span className="adult-label">Age of the youngest child:</span>
    <textarea
      placeholder="....."
      rows="1"
      cols="60"
    ></textarea>
  </label>
</div>
<br></br>

          <p class="card-text"><b>Do children visit this House</b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>
<br></br>

         <p class="card-text"><b>Does anyone in the Household have any allergies to pets? </b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>




        </p>
      </div>
    </div>
  </div>


  <div class="col">
    <div class="card">
      {/* <img src="..." class="card-img-top" alt="..."> */}
      <div class="card-body">
        <h5 class="card-title">Your Life style</h5>
        <p class="card-text"><b>Your life style and work pattern</b></p>
                <label>
  <textarea
    placeholder="Type here....."
    rows="2"
    cols="60"
  ></textarea>
</label>

<p class="card-text"><b>Your experience with animals</b></p>
                <label>
  <textarea
    placeholder="Type here....."
    rows="2"
    cols="60"
  ></textarea>
</label>



         <p class="card-text"><b>Do you plan to move home in the next 6 months? </b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>


         <p class="card-text"><b>Do you have any holidays planned in the next 3 months? </b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>


         <p class="card-text"><b>Do you have your own suitable transport? </b></p>
<label>
    <div className="radio-row">
  <label>
    <input type="radio" name="choice" value="yes" /> Yes
  </label>

  <label>
    <input type="radio" name="choice" value="no" /> No
  </label>
</div>
</label>

<p class="card-text"><b>Other animals</b></p>
                <label>
  <textarea
    placeholder="Type here....."
    rows="2"
    cols="60"
  ></textarea>
</label>


        
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      {/* <img src="..." class="card-img-top" alt="..."> */}
      <div class="card-body">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      {/* <img src="..." class="card-img-top" alt="..."> */}
      <div class="card-body">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
      </div>
    </div>
  </div>
</div>

<br></br>
<br></br>


<from>
  <label>
    <button className="textalign=center">Submit</button>
  </label>
</from>

    </div>






<br></br>
  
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

export default Userinfo;
