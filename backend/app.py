from flask import Flask, request, jsonify
import google.generativeai as genai
import os

app = Flask(__name__)

# Set your API key securely
os.environ["GOOGLE_API_KEY"] = "YOUR_GEMINI_API_KEY"
genai.configure(api_key=os.environ["GOOGLE_API_KEY"])

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")
    
    model = genai.GenerativeModel("gemini-1.5-flash")
    response = model.generate_content(user_message)
    
    return jsonify({"reply": response.text})

if __name__ == "__main__":
    app.run(debug=True)
