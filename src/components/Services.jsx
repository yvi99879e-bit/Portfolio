function Services() {
  return (
    <section className="container my-5">

      <h1 className="text-center">My Services</h1>
      <p className="text-center">
        Services that I provide to my clients.
      </p>

      <div className="row mt-4">

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4 text-center">

            <h1>💻</h1>

            <h3>Web Development</h3>

            <p>
              Build responsive websites using HTML, CSS,
              Bootstrap and React.
            </p>

            <button className="btn btn-outline-primary">
              Learn More
            </button>

          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4 text-center">

            <h1>🎨</h1>

            <h3>UI / UX Design</h3>

            <p>
              Design clean and user-friendly
              website interfaces.
            </p>

            <button className="btn btn-outline-success">
              Learn More
            </button>

          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4 text-center">

            <h1>🗄️</h1>

            <h3>Backend Development</h3>

            <p>
              Create APIs using Node.js,
              Express.js and MySQL.
            </p>

            <button className="btn btn-outline-danger">
              Learn More
            </button>

          </div>
        </div>

      </div>

    </section>
  );
}

export default Services;