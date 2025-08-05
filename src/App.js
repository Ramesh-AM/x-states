import React, { useEffect, useState } from 'react';
import './App.css';

const App = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const [selectionComplete, setSelectionComplete] = useState(false);

  // Get countries on mount
  useEffect(() => {
    fetch('https://crio-location-selector.onrender.com/countries')
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error('Error fetching countries:', err));
  }, []);

  // Get states when country changes
  useEffect(() => {
    if (selectedCountry) {
      fetch(
        `https://crio-location-selector.onrender.com/country=${selectedCountry}/states`
      )
        .then((res) => res.json())
        .then((data) => {
          setStates(data);
          setCities([]);
          setSelectedState('');
          setSelectedCity('');
          setSelectionComplete(false);
        })
        .catch((err) => console.error('Error fetching states:', err));
    }
  }, [selectedCountry]);

  // Get cities when state changes
  useEffect(() => {
    if (selectedCountry && selectedState) {
      fetch(
        `https://crio-location-selector.onrender.com/country=${selectedCountry}/state=${selectedState}/cities`
      )
        .then((res) => res.json())
        .then((data) => {
          setCities(data);
          setSelectedCity('');
          setSelectionComplete(false);
        })
        .catch((err) => console.error('Error fetching cities:', err));
    }
  }, [selectedState]);

  // On city select, mark selection complete
  useEffect(() => {
    if (selectedCity) {
      setSelectionComplete(true);
    }
  }, [selectedCity]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Select Location</h2>
      <div>
        {/* Country Dropdown */}
        <label>
          <select
            data-testid="country"
            onChange={(e) => setSelectedCountry(e.target.value)}
            value={selectedCountry}
          >
            <option value="">Select Country</option>
            {countries.map((country) => (
              <option
                key={country}
                value={country}
                data-testid={`country-option-${country}`}
              >
                {country}
              </option>
            ))}
          </select>
        </label>
      </div>
      {/* State Dropdown */}
      <div>
        <label>
          <select
            data-testid="state"
            onChange={(e) => setSelectedState(e.target.value)}
          value={selectedState}
          disabled={!selectedCountry}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option
              key={state}
              value={state}
              data-testid={`state-option-${state}`}
            >
              {state}
            </option>
          ))}
        </select>
      </label>
      </div>
      
      {/* City Dropdown */}
      <div>
        <label>
          <select
            data-testid="city"
            onChange={(e) => setSelectedCity(e.target.value)}
          value={selectedCity}
          disabled={!selectedState}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option
              key={city}
              value={city}
              data-testid={`city-option-${city}`}
            >
              {city}
            </option>
          ))}
        </select>
      </label>
      </div>
      {/* Final Selection Display */}
      {selectionComplete && (
        <p data-testid="selected-location">
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </p>
      )}
    </div>
  );
};

export default App;

