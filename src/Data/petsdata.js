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
// import Cat from "../asset/cat1.jpg";
import Catt from "../asset/cat2.jpg";
import Cattt from "../asset/cat3.jpg";
import Cat16 from "../asset/cat4.jpg";
import Cat17 from "../asset/cat5.jpg";
import Cat18 from "../asset/cat6.jpg";
import Cat19 from "../asset/cat7.jpg";
import Cat20 from "../asset/cat8.jpg";
// import Cat21 from "../asset/cat9.jpg";
import Rab from "../asset/rabit1.jpg";
import Rabb from "../asset/rabit2.jpg";
// import Rabbi from "../asset/rabit3.jpg";
// import Rabbit from "../asset/rabit4.jpg";
import Rabbitt from "../asset/rabit5.jpg";


const petsData = [
  // your petsData stays unchanged...
  {
    id: 1,
    name: "Odin",
    age: 7,
    breed: "Cocker Spaniel",
    location: "Biggleswade",
    image: Dog,
    type: "Dog",
  },
  {
    id: 2,
    name: "Luca",
    age: 1,
    breed: "American Wirehair",
    location: "London",
    image: Dog1,
    type: "Dog",
  },
  {
    id: 3,
    name: "Barney",
    age: 2,
    breed: "Toy Poodle",
    location: "Middlewich",
    image: Dog2,
    type: "Dog",
  },
  {
    id: 4,
    name: "Poppy",
    age: 2,
    breed: "Beagle",
    location: "Beagle Town",
    image: Dog3,
    type: "Dog",
  },
  {
    id: 5,
    name: "Lussi",
    age: 2,
    breed: "Beagle",
    location: "America",
    image: Dog4,
    type: "Dog",
  },
  {
    id: 6,
    name: "Meow",
    age: 2,
    breed: "Beagle",
    location: "Rassiya",
    image: Cat19,
    type: "Cat",
  },
  {
    id: 6,
    name: "Luca",
    age: 2,
    breed: "Beagle",
    location: "American Wirehair",
    image: Cat16,
    type: "Cat",
  },
  {
    id: 7,
    name: "Roxen and Moxen",
    age: 2,
    breed: "Beagle",
    location: "American ",
    image: Dog5,
    type: "Dog",
  },
  {
    id: 8,
    name: "Pogo",
    age: 3,
    breed: "French Bulldog",
    location: "West Bromwich ",
    image: Dog6,
    type: "Dog",
  },
  {
    id: 9,
    name: "Puppy",
    age: 1,
    breed: "French Bulldog",
    location: "West Bengol ",
    image: Dog7,
    type: "Dog",
  },
  {
    id: 8,
    name: "Pollo",
    age: 1,
    breed: "French",
    location: "French",
    image: Dog8,
    type: "Dog",
  },
  {
    id: 9,
    name: "Lexi",
    age: 1,
    breed: "Mixed Breed / Other / Unknown",
    location: "Richmond",
    image: Rab,
    type: "Rabbit",
  },
  {
    id: 10,
    name: "Mickey",
    age: 4,
    breed: "Boxer",
    location: "Haywards Heath",
    image: Dog9,
    type: "Dog",
  },
  {
    id: 11,
    name: "yoyo",
    age: 4,
    breed: "Runner",
    location: "Swansea",
    image: Dog10,
    type: "Dog",
  },
  {
    id: 12,
    name: "Princess",
    age: 4,
    breed: "British Shorthair",
    location: "London",
    image: Cat18,
    type: "Cat",
  },
  {
    id: 13,
    name: "Milo",
    age: 2,
    breed: "Domestic Shorthair",
    location: "London",
    image: Cat17,
    type: "Cat",
  },
  {
    id: 14,
    name: "Robo",
    age: 1,
    breed: "Domestic ",
    location: "paris",
    image: Rabb,
    type: "Rabbit",
  },
  {
    id: 15,
    name: "Dotty",
    age: 2,
    breed: "Arabian Mau ",
    location: "Arabi",
    image: Catt,
    type: "Cat",
  },
  {
    id: 16,
    name: "Nova",
    age: 1,
    breed: "Mixed Breed / Moggie",
    location: "London",
    image: Cattt,
    type: "Cat",
  },
  {
    id: 17,
    name: "Bear",
    age: 2,
    breed: "Chihuahua",
    location: "Hull",
    image: Dog11,
    type: "Dog",
  },
  {
    id: 18,
    name: "Kaya ",
    age: 0,
    breed: "Mixed Breed, Jack Russell, Yorkshire Terrier",
    location: "Biggleswade",
    image: Dog12,
    type: "Dog",
  },
  {
    id: 19,
    name: "Dave",
    age: 1,
    breed: " Staffordshire Bull Terrier",
    location: "Carlisle",
    image: Dog13,
    type: "Dog",
  },
  {
    id: 20,
    name: "Luna ",
    age: 1,
    breed: "Mixed Breed, American Bulldog",
    location: "Egremont",
    image: Dog14,
    type: "Dog",
  },
  {
    id: 21,
    name: "Lucky",
    age: 1,
    breed: "Mixed Breed, American Bulldog",
    location: "Egremont",
    image: Cat20,
    type: "Cat",
  },
  {
    id: 22,
    name: "messi and sessi",
    age: 1,
    breed: "Mixed Breed",
    location: "Egremont",
    image: Rabbitt,
    type: "Rabbit",
  },
];

export default petsData;
