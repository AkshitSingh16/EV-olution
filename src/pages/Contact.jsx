import "./Contact.css";
import Footer from "../Components/Footer/Footer";

import Swal from "sweetalert2";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submitted");

    Swal.fire({
      icon: "success",
      title: "Message Sent Successfully!",
      text: "Thank you for contacting EV-olution. We will get back to you soon.",
      confirmButtonText: "OK",
      confirmButtonColor: "#ff4b4b",
      background: "#1e293b",
      color: "#ffffff",
    }).then(() => {
      e.target.reset();
    });
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <p>
        We'd love to hear from you. Feel free to reach out for any
        questions, suggestions, or support.
      </p>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Get in Touch</h2>

          <p>
            <strong>📞 Phone:</strong> +91 98765 43210
          </p>

          <p>
            <strong>📧 Email:</strong> support@evolution.com
          </p>

          <p>
            <strong>📍 Address:</strong> New Delhi, India
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>
      <Footer />
    </div>
  );
};

export default Contact;