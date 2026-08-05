import "./Gallery.css";
import Footer from "../Components/Footer/Footer";

import tesla from "../assets/tesla.jpeg";
import byd from "../assets/byd.jpeg";
import nexon from "../assets/nexon.jpeg";
import mg from "../assets/mg.jpeg";
import hyundai from "../assets/hyundai.jpeg";
import mahindra from "../assets/mahindra.jpeg";

const cars = [
  {
    image: tesla,
    name: "Tesla Model Y",
    price: "₹60 Lakh",
    range: "533 km",
    battery: "75 kWh",
  },
  {
    image: byd,
    name: "BYD Seal",
    price: "₹42 Lakh",
    range: "570 km",
    battery: "82.5 kWh",
  },
  {
    image: nexon,
    name: "Tata Nexon EV",
    price: "₹15 Lakh",
    range: "465 km",
    battery: "40.5 kWh",
  },
  {
    image: mg,
    name: "MG Windsor EV",
    price: "₹18 Lakh",
    range: "460 km",
    battery: "50.6 kWh",
  },
  {
    image: hyundai,
    name: "Hyundai Ioniq 5",
    price: "₹46 Lakh",
    range: "631 km",
    battery: "72.6 kWh",
  },
  {
    image: mahindra,
    name: "Mahindra BE 6",
    price: "₹20 Lakh",
    range: "550 km",
    battery: "79 kWh",
  },
];

const Gallery = () => {
  return (
    <div className="gallery-page">

      <h1>Electric Vehicle Gallery</h1>

      <p>Explore the latest electric vehicles from leading manufacturers.</p>

      <div className="gallery-grid">

        {cars.map((car, index) => (

          <div className="gallery-card" key={index}>

            <img src={car.image} alt={car.name} />

            <div className="gallery-content">

              <h2>{car.name}</h2>

              <p>💰 Price : {car.price}</p>

              <p>🔋 Battery : {car.battery}</p>

              <p>⚡ Range : {car.range}</p>

            </div>

          </div>

        ))}

      </div>
    
      <Footer />

    </div>

  );
};

export default Gallery;