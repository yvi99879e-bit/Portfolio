function Skills() {
  return (
    <section className="container my-5">

      <h1 className="text-center">My Skills</h1>
      <p className="text-center">
        Technologies and tools I work with.
      </p>

      <div className="row mt-5">

        {/* Frontend Skills */}
        <div className="col-lg-6">
          <div className="card shadow p-4">

            <h2>Frontend Skills</h2>

            <p>HTML</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-primary"
                style={{ width: "95%" }}
              >
                95%
              </div>
            </div>

            <p>CSS</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-success"
                style={{ width: "90%" }}
              >
                90%
              </div>
            </div>

            <p>JavaScript</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-warning"
                style={{ width: "85%" }}
              >
                85%
              </div>
            </div>

            <p>React</p>
            <div className="progress">
              <div
                className="progress-bar bg-info"
                style={{ width: "80%" }}
              >
                80%
              </div>
            </div>

          </div>
        </div>

        {/* Backend Skills */}
        <div className="col-lg-6">
          <div className="card shadow p-4">

            <h2>Backend Skills</h2>

            <p>Node.js</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-dark"
                style={{ width: "80%" }}
              >
                80%
              </div>
            </div>

            <p>Express.js</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-danger"
                style={{ width: "78%" }}
              >
                78%
              </div>
            </div>

            <p>MySQL</p>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-secondary"
                style={{ width: "82%" }}
              >
                82%
              </div>
            </div>

            <p>Git & GitHub</p>
            <div className="progress">
              <div
                className="progress-bar bg-primary"
                style={{ width: "88%" }}
              >
                88%
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;