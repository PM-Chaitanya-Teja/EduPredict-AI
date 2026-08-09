import pandas as pd

data = pd.read_csv("dataset/student-mat.csv", sep=";")

print("===== DATASET INFORMATION =====")
print(data.info())

print("\n===== MISSING VALUES =====")
print(data.isnull().sum())

print("\n===== DUPLICATE ROWS =====")
print(data.duplicated().sum())

print("\n===== STATISTICAL SUMMARY =====")
print(data.describe())

print("\n===== TARGET (G3) DISTRIBUTION =====")
print(data["G3"].value_counts().sort_index())