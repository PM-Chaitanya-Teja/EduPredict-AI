import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

data = pd.read_csv("dataset/student-mat.csv", sep=";")

plt.figure(figsize=(8, 5))

sns.boxplot(x="studytime", y="G3", data=data)

plt.title("Study Time vs Final Grade")
plt.xlabel("Study Time")
plt.ylabel("Final Grade (G3)")

plt.tight_layout()
plt.show()