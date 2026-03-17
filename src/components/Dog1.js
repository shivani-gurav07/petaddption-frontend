import React from "react";
import "./Dog1.css";

export default function PetDetail() {
  return (
    <div className="pet-detail-container">
      {/* Left content */}
      <div className="pet-info">
        <h1>Odin</h1>
        <p className="breed-age">
          Cocker Spaniel <span className="divider">|</span>
          <span className="age"> 7 years old</span>
        </p>
        <hr />

        <h2>Odin Description</h2>

        <p>
          <strong>Personality:</strong>
          <br />
          My dog is a big Cocker Spaniel who is a certified goofball. He’s a
          hilarious mix of wild energy and pure affection. He loves everyone and
          every second of life, and his favorite hobby is trying to squeeze his
          large body onto your lap for a cuddle.
        </p>

        <p>
          He does have a cage at night to sleep in as he doesn’t really want to
          settle without one, but it may be because we have a busy household,
          he will fall asleep though after a nice long walk!
        </p>

        <p>
          <strong>Activity:</strong>
          <br />
          Odin absolutely loves to play! His favorite things include chasing
          bubbles like a little kid, splashing around with the hosepipe, and
          engaging in a good game of tug-of-war. The ocean waves might make him
          a bit hesitant, but anything else involving water and toys is fair
          game. He’s always up for some fun and adventure!
        </p>

        <p>
          <strong>Diet:</strong>
          <br />
          When it comes to food, Odin is not a picky eater. He enjoys his
          regular dry food...
        </p>
      </div>

      {/* Right fixed sidebar */}
      <div className="pet-sidebar">
        <div className="sidebar-box">
          <p>
            I am being cared for by:
            <br />
            <strong>Private Owner, Biggleswade</strong>
          </p>
          <p className="donation">
            <strong>Adoption Donation: £225</strong>
          </p>
        </div>
        <button className="apply-btn">Apply for Odin</button>
      </div>
    </div>
  );
}
