import myimg from "../assets/Image/web.jpg";

function About() {
  return (
    <section className="container my-5">

      <h1 className="text-center">About Me</h1>
      <p className="text-center">
        Learn more about my background and experience.
      </p>

      <div className="row align-items-center mt-5">

        <div className="col-lg-6">
          <img
            src={myimg}
            alt="web"
            className="img-fluid rounded"
          />
        </div>

        <div className="col-lg-6">

          <h2>Full Stack Developer</h2>

          <div className="row mt-4">

            <div className="col-md-6">
              <p><strong>Name:</strong> Vaibhav Verma</p>
              <p><strong>Email:</strong> yvi99879e@gmail.com</p>
              <p><strong>Phone:</strong> 79065176412</p>
            </div>

            <div className="col-md-6">
              <p><strong>Experience:</strong> Python Developer</p>
              <p><strong>Location:</strong> India</p>
              <p><strong>Freelance:</strong> Available</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;