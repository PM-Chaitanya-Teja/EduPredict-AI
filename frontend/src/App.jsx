import { useState } from "react";

function App() {
    const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    school: "GP",
    sex: "F",
    age: 16,
    address: "U",
    famsize: "GT3",
    Pstatus: "T",
    Medu: 3,
    Fedu: 3,
    Mjob: "services",
    Fjob: "other",
    reason: "course",
    guardian: "mother",
    traveltime: 1,
    studytime: 2,
    failures: 0,
    schoolsup: "no",
    famsup: "yes",
    paid: "no",
    activities: "yes",
    nursery: "yes",
    higher: "yes",
    internet: "yes",
    romantic: "no",
    famrel: 4,
    freetime: 3,
    goout: 3,
    Dalc: 1,
    Walc: 2,
    health: 4,
    absences: 4,
    G1: 12,
    G2: 13,
  });

    const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed");
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to connect to the prediction server. Make sure Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar navbar-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">
            <i className="bi bi-mortarboard-fill me-2"></i>
            EduPredict AI
          </span>

          <span className="navbar-text">
            Student Performance Prediction
          </span>
        </div>
      </nav>

      <main className="container py-5">

        {/* Hero */}
        <div className="text-center mb-5">
          <div className="hero-icon mb-3">
            <i className="bi bi-graph-up-arrow"></i>
          </div>

          <h1 className="display-5 fw-bold">
            Predict Your Academic Performance
          </h1>

          <p className="lead text-muted">
            Enter your academic, personal and lifestyle information
            to get an AI-powered performance prediction.
          </p>
        </div>

        {/* Form */}
        <div className="card prediction-card shadow-sm">

          {/* Personal Information */}
          <div className="section-header">
            <i className="bi bi-person-fill"></i>
            <div>
              <h4>Personal Information</h4>
              <p>Basic student details</p>
            </div>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <label className="form-label">Age</label>
              <input
                type="number"
                className="form-control"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="15"
                max="22"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                name="sex"
                value={formData.sex}
                onChange={handleChange}
              >
                <option value="F">Female</option>
                <option value="M">Male</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">School</label>
              <select
                className="form-select"
                name="school"
                value={formData.school}
                onChange={handleChange}
              >
                <option value="GP">Gabriel Pereira</option>
                <option value="MS">Mousinho da Silveira</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Address</label>
              <select
                className="form-select"
                name="address"
                value={formData.address}
                onChange={handleChange}
              >
                <option value="U">Urban</option>
                <option value="R">Rural</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Family Size</label>
              <select
                className="form-select"
                name="famsize"
                value={formData.famsize}
                onChange={handleChange}
              >
                <option value="GT3">Greater than 3</option>
                <option value="LE3">3 or less</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Parent Relationship</label>
              <select
                className="form-select"
                name="Pstatus"
                value={formData.Pstatus}
                onChange={handleChange}
              >
                <option value="T">Living together</option>
                <option value="A">Apart</option>
              </select>
            </div>

          </div>

          {/* Academic Information */}
          <div className="section-header mt-5">
            <i className="bi bi-book-fill"></i>
            <div>
              <h4>Academic Information</h4>
              <p>Your study habits and previous performance</p>
            </div>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <label className="form-label">Study Time</label>
              <select
                className="form-select"
                name="studytime"
                value={formData.studytime}
                onChange={handleChange}
              >
                <option value="1">Less than 2 hours</option>
                <option value="2">2 – 5 hours</option>
                <option value="3">5 – 10 hours</option>
                <option value="4">More than 10 hours</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Past Failures</label>
              <input
                type="number"
                className="form-control"
                name="failures"
                value={formData.failures}
                onChange={handleChange}
                min="0"
                max="3"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Absences</label>
              <input
                type="number"
                className="form-control"
                name="absences"
                value={formData.absences}
                onChange={handleChange}
                min="0"
                max="75"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">First Period Grade (G1)</label>
              <input
                type="number"
                className="form-control"
                name="G1"
                value={formData.G1}
                onChange={handleChange}
                min="0"
                max="20"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Second Period Grade (G2)</label>
              <input
                type="number"
                className="form-control"
                name="G2"
                value={formData.G2}
                onChange={handleChange}
                min="0"
                max="20"
              />
            </div>

          </div>

          {/* Family & Support */}
          <div className="section-header mt-5">
            <i className="bi bi-people-fill"></i>
            <div>
              <h4>Family & Support</h4>
              <p>Education and support environment</p>
            </div>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <label className="form-label">Mother's Education</label>
              <select
                className="form-select"
                name="Medu"
                value={formData.Medu}
                onChange={handleChange}
              >
                <option value="0">None</option>
                <option value="1">Primary education</option>
                <option value="2">5th–9th grade</option>
                <option value="3">Secondary education</option>
                <option value="4">Higher education</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Father's Education</label>
              <select
                className="form-select"
                name="Fedu"
                value={formData.Fedu}
                onChange={handleChange}
              >
                <option value="0">None</option>
                <option value="1">Primary education</option>
                <option value="2">5th–9th grade</option>
                <option value="3">Secondary education</option>
                <option value="4">Higher education</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Family Support</label>
              <select
                className="form-select"
                name="famsup"
                value={formData.famsup}
                onChange={handleChange}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Extra School Support</label>
              <select
                className="form-select"
                name="schoolsup"
                value={formData.schoolsup}
                onChange={handleChange}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Internet Access</label>
              <select
                className="form-select"
                name="internet"
                value={formData.internet}
                onChange={handleChange}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Higher Education Goal</label>
              <select
                className="form-select"
                name="higher"
                value={formData.higher}
                onChange={handleChange}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

          </div>

          {/* Lifestyle */}
          <div className="section-header mt-5">
            <i className="bi bi-heart-pulse-fill"></i>
            <div>
              <h4>Lifestyle & Wellbeing</h4>
              <p>Daily activities and wellbeing indicators</p>
            </div>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <label className="form-label">Free Time</label>
              <input
                type="number"
                className="form-control"
                name="freetime"
                value={formData.freetime}
                onChange={handleChange}
                min="1"
                max="5"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Going Out</label>
              <input
                type="number"
                className="form-control"
                name="goout"
                value={formData.goout}
                onChange={handleChange}
                min="1"
                max="5"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Health Status</label>
              <input
                type="number"
                className="form-control"
                name="health"
                value={formData.health}
                onChange={handleChange}
                min="1"
                max="5"
              />
            </div>

          </div>

          {/* Predict button */}
          <div className="text-center mt-5">
            <button
            className="btn btn-predict px-5 py-3"
              onClick={handlePredict}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Analyzing...
                </>
              ) : (
                <>
                  <i className="bi bi-stars me-2"></i>
                  Predict Performance
                </>
              )}
            </button>
          </div>

        </div>

              {error && (
        <div className="container pb-4">
          <div className="alert alert-danger text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        </div>
      )}

      {result && (
        <div className="container pb-5">
          <div className="result-card shadow-sm">

            <div className="text-center">
              <div className="result-icon">
                <i className="bi bi-stars"></i>
              </div>

              <p className="text-muted mb-1">
                AI Predicted Final Grade
              </p>

              <h2 className="predicted-grade">
                {result.predicted_grade} / 20
              </h2>

              <span
                className={`badge ${
                  result.risk_level === "Low"
                    ? "text-bg-success"
                    : result.risk_level === "Medium"
                    ? "text-bg-warning"
                    : "text-bg-danger"
                }`}
              >
                {result.risk_level} Risk
              </span>

              <h4 className="mt-3">
                {result.status === "Pass" ? (
                  <span className="text-success">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Pass
                  </span>
                ) : (
                  <span className="text-danger">
                    <i className="bi bi-x-circle-fill me-2"></i>
                    Needs Improvement
                  </span>
                )}
              </h4>
            </div>

          </div>
        </div>
      )}
      </main>

      <footer className="text-center py-4">
        <small>
          EduPredict AI • Powered by Machine Learning
        </small>
      </footer>
    </div>
  );
}

export default App;