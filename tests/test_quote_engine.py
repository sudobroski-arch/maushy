import sys
import os

# Add the api directory to the path so we can import the logic
sys.path.append(os.path.join(os.path.dirname(__file__), '../api'))

from engine import calculate_cost

def test_calculation():
    # Test case: 2000 sqft Residential in Nairobi, Standard Finish, Standard Luxury
    # Expected: 2000 * 50 * 1.0 * 1.5 * 1.0 = 150,000
    estimate = calculate_cost("Residential", 2000, "Nairobi", "Standard", "Standard")
    print(f"Test 1 (Residential 2000sqft Nairobi): Expected 150,000.0, Got {estimate}")
    assert estimate == 150000.0

    # Test case: 1000 sqft Commercial in Coast, Premium Finish, High-end Luxury
    # Expected: 1000 * 60 * 1.15 * 2.2 * 1.4 = 212,520
    estimate = calculate_cost("Commercial", 1000, "Coast", "Premium", "High-end")
    print(f"Test 2 (Commercial 1000sqft Coast): Expected 212,520.0, Got {estimate}")
    assert estimate == 212520.0

if __name__ == "__main__":
    try:
        test_calculation()
        print("All Python logic tests passed!")
    except AssertionError as e:
        print(f"Test failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"An error occurred: {e}")
        sys.exit(1)
