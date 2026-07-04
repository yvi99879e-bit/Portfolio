function Contact() {
  return (
    <section className="container my-5">

      <h1 className="text-center">Contact Me</h1>
      <p className="text-center">
        Have a question or want to work together? Feel free to contact me.
      </p>

      <div className="row mt-5">

        {/* Contact Info */}
        <div className="col-lg-4">
          <div className="card shadow p-4">

            <h2>Get In Touch</h2>

            <p>📍 India</p>
            <p>📧 vaibhav@example.com</p>
            <p>📞 +91 7906516412</p>
            <p>🌐 www.portfolio.com</p>

          </div>
        </div>

        {/* Contact Form */}
        <div className="col-lg-8">
          <div className="card shadow p-4">

            <div className="row">

              <div className="col-md-6 mb-3">
                <label>Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            <div className="mb-3">
              <label>Subject</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter subject"
              />
            </div>

            <div className="mb-3">
              <label>Message</label>
              <textarea
                className="form-control"
                rows="5"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button className="btn btn-primary">
              Send Message
            </button>

          </div>
        </div>

      </div>

    </section>
  );
}

export default Contact;