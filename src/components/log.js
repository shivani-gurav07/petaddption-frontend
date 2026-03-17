import React, { useState } from "react";
import "./log.css"; 
import Dog1 from '../asset/dog7.jpg'

export default function RegisterPopup({ triggerText = "Log in / Register" }) {
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Trigger Button */}
      <button className="login-register-btn" onClick={() => setShow(true)}>
        {triggerText}
      </button>

      {/* Popup Modal */}
      {show && (
        <div className="popup-overlay">
          <div className="popup-container">
            {/* Left Section */}
            <div className="popup-left">
              <div className="green-frame">
                <img src={Dog1} alt="Dog" height={100}
                 
                />
                {/* <p className="img-caption">Log in or register</p> */}
              </div>
            </div>

            {/* Right Section */}
            <div className="popup-right">
              <button className="close-btn" onClick={() => setShow(false)}>
                ✕
              </button>
              




              <form>
                <div className="input-group">
                  <input type="email" placeholder="Email" required />
                  {/* <span className="icon">📧</span> */}
                </div>
                <div className="input-group">
                  <input type="password" placeholder="Password" required />
                  {/* <span className="icon">🔒</span> */}
                </div>
                <div className="input-group split">
                  <input type="text" placeholder="First Name" required />
                  <input type="text" placeholder="Last Name" required />
                </div>


                 <button type="reset" className="register-btn">
    CLEAR
  </button>


                <label className="checkbox">
                  <input type="checkbox" required /> I have read and agree to the{" "}
                  <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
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
    </>
  );
}
