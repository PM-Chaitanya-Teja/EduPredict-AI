import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from xgboost import XGBRegressor


# Load dataset
data = pd.read_csv("dataset/student-mat.csv", sep=";")


# Separate features and target
X = data.drop("G3", axis=1)
y = data["G3"]


# Identify column types
categorical_columns = X.select_dtypes(include=["object"]).columns


# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_columns
        )
    ],
    remainder="passthrough"
)


# Create XGBoost model
model = XGBRegressor(
    n_estimators=200,
    max_depth=4,
    learning_rate=0.05,
    random_state=42
)


# Create complete pipeline
pipeline = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        ("model", model)
    ]
)


# Train the complete pipeline
pipeline.fit(X, y)


# Save the pipeline
joblib.dump(pipeline, "student_performance_model.pkl")


print("Model trained successfully!")
print("Model saved as student_performance_model.pkl")