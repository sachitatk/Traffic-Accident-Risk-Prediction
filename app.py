from flask import Flask, render_template, request, jsonify
import pickle

app = Flask(__name__)

model = pickle.load(open("model.pkl","rb"))

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    weather = int(data["weather"])
    traffic = int(data["traffic"])
    visibility = float(data["visibility"])

    result = model.predict([[weather, traffic, visibility]])
    risk = max(0, min(100, int(result[0])))

    return jsonify({"risk": risk})

if __name__ == "__main__":
    app.run(debug=True)