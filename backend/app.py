from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd


# Create Flask application
app = Flask(__name__)

# Allow frontend to communicate with backend
CORS(app)


# Load trained ML pipeline
model = joblib.load("student_performance_model.pkl")


@app.route("/")
def home():
    return jsonify({
        "message": "EduPredict AI Backend is running!"
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:
        # Get student data from request
        data = request.get_json()

        # Convert data into DataFrame
        student_data = pd.DataFrame([data])

        # Make prediction
        prediction = model.predict(student_data)[0]

        # Keep grade within 0-20
        prediction = max(0, min(20, prediction))

        # Determine pass/fail
        if prediction >= 10:
            status = "Pass"
        else:
            status = "Fail"

        # Determine risk level
        if prediction < 8:
            risk = "High"
        elif prediction < 12:
            risk = "Medium"
        else:
            risk = "Low"

        return jsonify({
            "predicted_grade": round(float(prediction), 2),
            "status": status,
            "risk_level": risk
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 400


if __name__ == "__main__":
    app.run(debug=True)