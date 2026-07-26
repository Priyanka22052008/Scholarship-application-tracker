import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

# Load historical data
data = pd.read_csv("historical_data.csv")

# Convert scholarship type into numbers
data["scholarship_type"] = data["scholarship_type"].map({
    "Merit": 0,
    "SC": 1,
    "BC": 2
})

# Input features
X = data[
    [
        "days_at_stage",
        "previous_delays",
        "documents_complete",
        "scholarship_type"
    ]
]

# Target
y = data["needs_attention"]

# Split data into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Create model
model = DecisionTreeClassifier(random_state=42)

# Train model
model.fit(X_train, y_train)

# Test model
predictions = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, predictions)

print("Model trained successfully!")
print("Accuracy:", accuracy)

# Example new application
new_application = [[8, 2, 1, 0]]

prediction = model.predict(new_application)

if prediction[0] == 1:
    print("Prediction: Needs Attention")
else:
    print("Prediction: Normal")
# Save prediction
prediction_result = {
    "application_id": "S011",
    "prediction": "Needs Attention" if prediction[0] == 1 else "Normal"
}

import json

with open("predictions.json", "w") as file:
    json.dump(prediction_result, file, indent=4)

print("Prediction saved to predictions.json")