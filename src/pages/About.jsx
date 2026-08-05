import "./About.css";
import Footer from "../Components/Footer/Footer";

const About = () => {
  return (
    <div className="about-page">

      <div className="about-container">

        <h1>About EV-olution</h1>

        <p>
          EV-olution is a modern electric vehicle platform created to
          showcase the future of sustainable transportation. Our mission is
          to promote eco-friendly mobility by providing information about
          advanced electric vehicles, their technologies, and smart features.
        </p>

        <div className="about-grid">

          <div className="about-card">
            <h2>🌱 Our Mission</h2>
            <p>
              To accelerate the world's transition towards clean and
              sustainable transportation.
            </p>
          </div>

          <div className="about-card">
            <h2>⚡ Innovation</h2>
            <p>
              Featuring fast charging, AI navigation, smart connectivity,
              and advanced safety technologies.
            </p>
          </div>

          <div className="about-card">
            <h2>🚗 Why EV?</h2>
            <p>
              Electric vehicles reduce carbon emissions, lower maintenance
              costs, and provide a smooth driving experience.
            </p>
          </div>

          <div className="about-card">
            <h2>🌍 Vision</h2>
            <p>
              Building a greener future through innovation and sustainable
              transportation.
            </p>
          </div>

        </div>

      </div>

       <Footer />

    </div>
  );
};

export default About;