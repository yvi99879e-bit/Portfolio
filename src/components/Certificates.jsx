import img1 from "../assets/Image/technology.jpg";
import img2 from "../assets/Image/data.jpg";
import img3 from "../assets/Image/cyber.jpg";

function Certificates() {
    return (
        <>
            <section className="container my-5">

                <h1 className="text-center">My Certificates</h1>

                <p className="text-center">
                    Professional certifications and achievements.
                </p>

                <div className="row">

                    <div className="col-lg-4">
                        <img src={img1} alt="" className="img-fluid" />

                        <h3>Technology Development</h3>

                        <p>Issued by Forage</p>

                        <button className="btn btn-primary">
                            View Certificate
                        </button>
                    </div>

                    <div className="col-lg-4">
                        <img src={img2} alt="" className="img-fluid" />

                        <h3>Data Analytics</h3>

                        <p>Issued by Forage</p>

                        <button className="btn btn-success">
                            View Certificate
                        </button>
                    </div>

                    <div className="col-lg-4">
                        <img src={img3} alt="" className="img-fluid" />

                        <h3>Cyber Job Simulation</h3>

                        <p>Issued by Forage</p>

                        <button className="btn btn-warning">
                            View Certificate
                        </button>
                    </div>

                </div>

            </section>
        </>
    );
}

export default Certificates;