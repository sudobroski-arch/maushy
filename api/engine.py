# Constants for calculation logic
BASE_RATES = {
    "Commercial": 60,
    "Residential": 50,
    "Renovation": 35,
    "Electrical": 15,
    "Plumbing": 15,
    "Welding": 20,
    "Interior": 30,
    "Other": 40
}

LOCATION_MULTIPLIERS = {
    "Nairobi": 1.0,
    "Coast": 1.15,
    "Rift Valley": 1.1,
    "Central": 1.05,
    "Other": 1.2
}

FINISH_MULTIPLIERS = {
    "Basic": 1.0,
    "Standard": 1.5,
    "Premium": 2.2
}

LUXURY_MULTIPLIERS = {
    "Standard": 1.0,
    "High-end": 1.4,
    "Ultra-luxury": 2.0
}

def calculate_cost(service, size, location, finish, luxury):
    base_rate = BASE_RATES.get(service, 50)
    loc_mult = LOCATION_MULTIPLIERS.get(location, 1.0)
    fin_mult = FINISH_MULTIPLIERS.get(finish, 1.0)
    lux_mult = LUXURY_MULTIPLIERS.get(luxury, 1.0)
    
    # Logic: Estimate = Size * Base Rate * Loc * Finish * Luxury
    estimate = size * base_rate * loc_mult * fin_mult * lux_mult
    return round(estimate, 2)
