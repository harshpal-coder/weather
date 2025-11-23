import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ updateWeatherData }) {

        const API_URL = "https://api.openweathermap.org/data/2.5/weather";
        const API_KEY = "47ebaae88bef59bfa47160aa5355d535";

    // Fetch weather and validate response. Throws on error.
    let getWeatherInfo = async (query) => {
      const url = `${API_URL}?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`;
      const response = await fetch(url);
      if (!response.ok) {
        // try to read json error message, but fall back to status text
        let errText = response.statusText;
        try {
          const errJson = await response.json();
          if (errJson && errJson.message) errText = errJson.message;
        } catch (e) {
          // ignore JSON parse errors
        }
        throw new Error(`Weather API error: ${errText}`);
      }
      const data = await response.json();
      // guard against unexpected response shape
      if (!data || !data.main || !data.weather || !data.weather.length) {
        throw new Error('Unexpected weather data received');
      }
      let result = {
        temperature: data.main.temp,
        temperature_min: data.main.temp_min,
        temperature_max: data.main.temp_max,
        humidity: data.main.humidity,
        feels_like: data.main.feels_like,
        description: data.weather[0].description,
        city: data.name,
      };
      console.log(result);
      return result;
    };



  let [city, setCity] = useState("");
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState(null);

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        event.preventDefault();
        console.log("Searching weather for:", city);
        const query = city;
    if (!query) return;
    setError(null);
    setLoading(true);
    try {
      const weatherInfo = await getWeatherInfo(query);
      if (weatherInfo && typeof updateWeatherData === "function") {
        updateWeatherData(weatherInfo);
      }
      // clear input only after successful fetch
      setCity("");
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
    }

  return (
    <div className ="SearchBox">
        
        <form onSubmit={handleSubmit}>
          <TextField
            id="City"
            label="City Name"
            variant="outlined"
            required
            value={city}
            onChange={handleChange}
            disabled={loading}
            className="SearchBox__input"
          />
          <div style={{height:8}} />
          <Button variant="contained" type="submit" disabled={loading} className="SearchBox__button">
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </form>
        {error && <div className="SearchBox__error" role="alert">{error}</div>}
    </div>
  );
}

