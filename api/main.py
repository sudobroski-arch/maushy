from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

from engine import BASE_RATES, LOCATION_MULTIPLIERS, FINISH_MULTIPLIERS, LUXURY_MULTIPLIERS, calculate_cost

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"}), 200

@app.route('/calculate-quote', methods=['POST'])
def calculate_quote():
    data = request.json
    
    service = data.get('service', 'Residential')
    size = float(data.get('size', 0))
    location = data.get('location', 'Nairobi')
    finish = data.get('finish', 'Standard')
    luxury = data.get('luxury', 'Standard')
    
    total_estimate = calculate_cost(service, size, location, finish, luxury)
    
    return jsonify({
        "estimate": total_estimate,
        "currency": "USD",
        "breakdown": {
            "base_rate": BASE_RATES.get(service, 50),
            "location_multiplier": LOCATION_MULTIPLIERS.get(location, 1.0),
            "finish_multiplier": FINISH_MULTIPLIERS.get(finish, 1.0),
            "luxury_multiplier": LUXURY_MULTIPLIERS.get(luxury, 1.0)
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
