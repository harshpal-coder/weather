import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {

    // Use keys that match the data returned from the API wrapper in SearchBox
    const [weatherData, setWeatherData] = useState(
        {
            city: 'Delhi',
            feels_like: 24.84,
            humidity: 25.05,
            description: 'Haze',
            temperature_min: 20.0,
            temperature_max: 30.0,
            weather: 'clear sky'
        }
    );

    let updateWeatherData = (newData) => {
        setWeatherData(newData);
    }

    return (
        <div style={ {textAlign: "center"  }}>
            
            <h1>Weather Application</h1>
            <SearchBox updateWeatherData={updateWeatherData} />
            <InfoBox info={weatherData} />
        </div>
    );
}
