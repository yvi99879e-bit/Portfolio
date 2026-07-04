import heroImg from "../assets/Image/hero.jpg";

function Hero() {
    return (
        <>
            <section className="container my-5">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <h3>HII EVERYONE</h3>

                        <h1>Vaibhav Verma</h1>
                        <h2>Full Stack Developer</h2>

                        <p>
                            I design and develop modern, responsive and
                            user-friendly web applications using the latest
                            web technologies.
                        </p>

                        <button className="btn btn-primary me-3">
                            Hire Me
                        </button>

                        <button className="btn btn-outline-dark">
                            Download CV
                        </button>
                    </div>

                    <div className="col-lg-6 text-center">
                        <img
                            src={heroImg}
                            alt="Profile"
                            className="img-fluid rounded-circle"
                            style={{
                                width: "350px",
                                height: "350px",
                                objectFit: "cover"
                            }}
                        />
                    </div>

                </div>
            </section>
        </>
    );
}

export default Hero;