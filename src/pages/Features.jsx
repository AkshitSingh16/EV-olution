import React from "react";
import "./Features.css";
import Footer from "../Components/Footer/Footer";

const features = [
  {
    title: "Long Range Battery",
    description:
      "Drive up to 550 km on a single charge with our high-capacity lithium-ion battery.",
    icon: "🔋",
  },
  {
    title: "Fast Charging",
    description:
      "Charge your EV from 20% to 80% in just 30 minutes with DC fast charging.",
    icon: "⚡",
  },
  {
    title: "Top Speed",
    description:
      "Experience powerful acceleration and a top speed of 200 km/h.",
    icon: "🚗",
  },
  {
    title: "Smart Connectivity",
    description:
      "Control your vehicle remotely using the EV-olution mobile app.",
    icon: "📱",
  },
  {
    title: "Advanced Safety",
    description:
      "Equipped with ABS, airbags, lane assist, blind-spot detection, and emergency braking.",
    icon: "🛡️",
  },
  {
    title: "Eco Friendly",
    description:
      "Zero emissions, reduced carbon footprint, and a cleaner future.",
    icon: "🌱",
  },
  {
    title: "AI Navigation",
    description:
      "Get live traffic updates, nearby charging stations, and optimized routes.",
    icon: "🗺️",
  },
  {
    title: "Smart Parking",
    description:
      "360° camera and automatic parking assist for effortless parking.",
    icon: "🅿️",
  },
];

const Features = () => {
  return (
    <div className="features-page">
      <div className="features-header">
        <h1>Explore EV Features</h1>
        <p>
          Discover the cutting-edge technology that makes EV-olution smarter,
          faster, safer, and more sustainable.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>

            <h2>{feature.title}</h2>

            <p>{feature.description}</p>

          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Features;