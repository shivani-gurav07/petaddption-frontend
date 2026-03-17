import DogDetails from "../components/DogDetails";
import find from '../components/FindApet';



// Images
import Dog from "../asset/dog1.jpg";
import Dog1 from "../asset/dog2.jpg";
import Dog2 from "../asset/dog3.jpg";
import Dog3 from "../asset/dog4.jpg";
import Dog4 from "../asset/dog5.jpg";
import Dog5 from "../asset/dog6.jpg";
import Dog6 from "../asset/dog7.jpg";
import Dog7 from "../asset/dog8.jpg";
import Dog8 from "../asset/dog9.jpg";
import Dog9 from "../asset/dog10.jpg";
import Dog10 from "../asset/dog11.jpg";
import Dog11 from "../asset/dog12.jpg";
import Dog12 from "../asset/dog13.jpg";
import Dog13 from "../asset/dog14.jpg";
import Dog14 from "../asset/dog15.jpg";
import Catt from "../asset/cat2.jpg";
import Cattt from "../asset/cat3.jpg";
import Cat16 from "../asset/cat4.jpg";
import Cat17 from "../asset/cat5.jpg";
import Cat18 from "../asset/cat6.jpg";
import Cat19 from "../asset/cat7.jpg";
import Cat20 from "../asset/cat8.jpg";
import Rab from "../asset/rabit1.jpg";
import Rabb from "../asset/rabit2.jpg";

import Rabbitt from "../asset/rabit5.jpg";


const petsData = [
  {
      id: 1,
    name: "Odin",
    age: 7,
    breed: "Cocker Spaniel",
    location: "Biggleswade",
    image: Dog,
    type: "Dog",
   description :
      "Odin is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£120",
  },


  {
    id: 2,
    name: "Rubby",
    age: 1,
    breed: "American Wirehair",
    location: "London",
    image: Dog1,
    type: "Dog",
    description :
      "Rubby is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£420",
  },
  {
    id: 3,
    name: "Barney",
    age: 2,
    breed: "Toy Poodle",
    location: "Middlewich",
    image: Dog2,
    type: "Dog",
    description :
      "Barney is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£280",
  },
  {
    id: 4,
    name: "Poppy",
    age: 2,
    breed: "Beagle",
    location: "Beagle Town",
    image: Dog3,
    type: "Dog",
    description :
      "Poopy is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£430",
  },
  {
    id: 5,
    name: "Lussi",
    age: 2,
    breed: "Beagle",
    location: "America",
    image: Dog4,
    type: "Dog",
    description :
      "Lussi is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£610",
  },
  {
    id: 6,
    name: "Meow",
    age: 2,
    breed: "Beagle",
    location: "Rassiya",
    image: Cat19,
    type: "Cat",
    description :
      "Meow is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£320",
  },
  {
    id: 6,
    name: "Luca",
    age: 2,
    breed: "Beagle",
    location: "American Wirehair",
    image: Cat16,
    type: "Cat",
    description :
      "Luca is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£350",
  },
  {
    id: 7,
    name: "Roxen and Moxen",
    age: 2,
    breed: "Beagle",
    location: "American ",
    image: Dog5,
    type: "Dog",
    description :
      "Roxen and Moxen is a calm and loving dogs who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£550",
  },
  {
    id: 8,
    name: "Pogo",
    age: 3,
    breed: "French Bulldog",
    location: "West Bromwich ",
    image: Dog6,
    type: "Dog",
    description :
      "Pogo is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£300",
  },
  {
    id: 9,
    name: "Puppy",
    age: 1,
    breed: "French Bulldog",
    location: "West Bengol ",
    image: Dog7,
    type: "Dog",
    description :
      "Puppy is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£209",
  },
  {
    id: 8,
    name: "Pollo",
    age: 1,
    breed: "French",
    location: "French",
    image: Dog8,
    type: "Dog",
    description :
      "Pollo is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£190",
  },
  {
    id: 9,
    name: "Lexi",
    age: 1,
    breed: "Mixed Breed / Other / Unknown",
    location: "Richmond",
    image: Rab,
    type: "Rabbit",
    description :
      "Lexi is a calm and loving Rabbit who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£90",
  },
  {
    id: 10,
    name: "Mickey",
    age: 4,
    breed: "Boxer",
    location: "Haywards Heath",
    image: Dog9,
    type: "Dog",
    description :
      "Boxer is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£280",
  },
  {
    id: 11,
    name: "yoyo",
    age: 4,
    breed: "Runner",
    location: "Swansea",
    image: Dog10,
    type: "Dog",
    description :
      "YOYO is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£520",
  },
  {
    id: 12,
    name: "Princess",
    age: 4,
    breed: "British Shorthair",
    location: "London",
    image: Cat18,
    type: "Cat",
    description :
      "Princess is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£320",
  },
  {
    id: 13,
    name: "Milo",
    age: 2,
    breed: "Domestic Shorthair",
    location: "London",
    image: Cat17,
    type: "Cat",
    description :
      "Milo is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£220",
  },
  {
    id: 14,
    name: "Robo",
    age: 1,
    breed: "Domestic ",
    location: "paris",
    image: Rabb,
    type: "Rabbit",
    description :
      "Robo is a calm and loving rabbit who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£120",
  },
  {
    id: 15,
    name: "Dotty",
    age: 2,
    breed: "Arabian Mau ",
    location: "Arabi",
    image: Catt,
    type: "Cat",
    description :
      "Dotty is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£123",
  },
  {
    id: 16,
    name: "Nova",
    age: 1,
    breed: "Mixed Breed / Moggie",
    location: "London",
    image: Cattt,
    type: "Cat",
    description :
      "Nova is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£250",
  },
  {
    id: 17,
    name: "Bear",
    age: 2,
    breed: "Chihuahua",
    location: "Hull",
    image: Dog11,
    type: "Dog",
    description :
      "Bear is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£120",
  },
  {
    id: 18,
    name: "Kaya ",
    age: 0,
    breed: "Mixed Breed, Jack Russell, Yorkshire Terrier",
    location: "Biggleswade",
    image: Dog12,
    type: "Dog",
    description :
      "Kaya is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£160",
  },
  {
    id: 19,
    name: "Dave",
    age: 1,
    breed: " Staffordshire Bull Terrier",
    location: "Carlisle",
    image: Dog13,
    type: "Dog",
    description :
      "Dave is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£120",
  },
  {
    id: 20,
    name: "Luna ",
    age: 1,
    breed: "Mixed Breed, American Bulldog",
    location: "Egremont",
    image: Dog14,
    type: "Dog",
    description :
      "Luna is a calm and loving dog who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£100",
  },
  {
    id: 21,
    name: "Lucky",
    age: 1,
    breed: "Mixed Breed, American Bulldog",
    location: "Egremont",
    image: Cat20,
    type: "Cat",
    description :
      "Lucky is a calm and loving cat who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£125",
  },
  {
    id: 22,
    name: "messi and sessi",
    age: 1,
    breed: "Mixed Breed",
    location: "Egremont",
    image: Rabbitt,
    type: "Rabbit",
    description :
      "messi and sessi is a calm and loving Rabbits who enjoys gentle walks and lots of cuddles. He is well-trained and gets along well with children.",
    traits: ["Friendly House trained Good with kids Vaccinated"],
    health: { vaccinated: true, neutered: true, microchipped: true },
    adoptionFee: "£200",
  },
];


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



export default petsData;
