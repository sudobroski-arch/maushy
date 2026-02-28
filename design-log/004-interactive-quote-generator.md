# Design Log 004: Interactive Quote Generator

## Problem
The current quote section is a static form that doesn't provide immediate value to the user. It also lacks a detailed questionnaire to capture project-specific needs (size, location, luxury level).

## UX Strategy: "Guided Discovery"
Instead of a daunting form, we will use a multi-step questionnaire (Stepped UX).
- Each step features a single, clear question.
- Visual buttons with icons for selection.
- Real-time progress indicator.
- Immediate estimate display at the end (with a "Book Consultation" CTA).

### Questionnaire Flow
1. **Service Type**: Commercial, Residential, Renovation, etc.
2. **Project Size**: Numeric input (Approximate Square Footage).
3. **Location**: Region selection (Nairobi, Coast, Rift Valley, Central, Other).
4. **Finishing Level**: Basic (Clean, functional), Standard (Modern, quality), Premium (Top-tier imported materials).
5. **Luxury Level**: Standard, High-end, Ultra-luxury.

## Technical Design

### 1. Python Quote Logic (`quote_engine.py`)
A core logic engine that calculates the estimate based on:
- `base_rate`: Per square foot rate based on service type.
- `location_multiplier`: Varies by logistics/material access.
- `finish_multiplier`: 1.0 (Basic), 1.5 (Standard), 2.2 (Premium).
- `luxury_multiplier`: 1.0 (Standard), 1.4 (High-end), 2.0 (Ultra-luxury).

### 2. Frontend Integration
- A new interactive component in `index.html`.
- Javascript to manage state and step transitions.
- Fetch call to the Python backend (to be deployed on Cloud Run).

## Implementation Plan
### Phase 1: Python Engine
- Create `api/main.py` (Flask/FastAPI).
- Implement `calculate_quote` function.
- Test with sample data.

### Phase 2: Frontend UX
- Scaffold the step-by-step UI in `index.html`.
- Add CSS for animations and interactive states.
- Implement JS logic for navigation and data collection.

### Phase 3: Deployment
- Deploy the Python API using Cloud Run.
- Point the JS `fetch` to the production URL.

## Example Calculation
- 2000 sqft Residential.
- Nairobi (1.0x).
- Standard Finish (1.5x).
- High-end Luxury (1.4x).
- `Base Rate` = $50/sqft.
- `Estimate` = 2000 * 50 * 1.0 * 1.5 * 1.4 = $210,000.
