from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "AI Service Online"})

@app.route('/analyze', methods=['POST'])
def analyze():
    return jsonify({"intent": "mock_intent", "confidence": 0.99})

if __name__ == '__main__':
    app.run(port=5000, debug=True)
