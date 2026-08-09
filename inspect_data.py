import pandas as pd

data = pd.read_csv("dataset/student-mat.csv", sep=";")

print("First 5 rows:")
print(data.head())

print("\nDataset shape:")
print(data.shape)

print("\nColumn names:")
print(data.columns.tolist())