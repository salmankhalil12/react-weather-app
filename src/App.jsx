
import  { useState, useEffect } from 'react';
import { WiDaySunny, WiRain, WiCloudy } from 'react-icons/wi';
import './App.css';

const API_KEY = 'e93ab5f4cac0495eae7100014241805';

function App() {
  const [city, setCity] = useState('Karachi');
  const [query, setQuery] = useState('Karachi');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C');
  const [dark, setDark] = useState(false);
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${query}&days=5&aqi=no&alerts=no`);
        if (!res.ok) throw new Error('City not found');
        const data = await res.json();
        setWeather(data.current);
        setForecast(data.forecast.forecastday);
        localStorage.setItem('lastCity', query);
      } catch (err) {
        setError(err.message);
        setWeather(null);
        setForecast([]);
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, [query, unit]);

  useEffect(() => {
    const bubbleArray = Array.from({ length: 20 }, () => ({
      left: Math.random() * 100 + '%',
      size: Math.random() * 30 + 10 + 'px',
      delay: Math.random() * 10 + 's',
      duration: Math.random() * 15 + 5 + 's'
    }));
    setBubbles(bubbleArray);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(city);
  };

  const toggleUnit = () => setUnit(unit === 'C' ? 'F' : 'C');
  const toggleDark = () => setDark(!dark);

  const getWeatherIcon = (condition) => {
    if (condition.includes('cloud')) return <WiCloudy size={64} />;
    if (condition.includes('rain')) return <WiRain size={64} />;
    return <WiDaySunny size={64} />;
  };

  return (
    <div className={`${dark ? 'dark' : ''} bubble-bg min-h-screen flex flex-col items-center justify-start p-6 transition-colors bg-blue-900 text-gray-200`}>
      
      {bubbles.map((b, i) => (
        <div key={i} className="bubble" style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration }}></div>
      ))}

      <h1 className="text-4xl font-bold mb-6 z-10 relative">Weather App </h1>

      <div className=" w-full items-center justify-center flex gap-2 mb-6 z-10 relative">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="w-100 text-white px-5 py-3 items-center rounded-xl border border-gray-300 text-black" />
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Search</button>
        </form>
        <button onClick={toggleUnit} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">°{unit}</button>
      </div>

      {loading && <p className="animate-pulse text-xl z-10 relative">Loading...</p>}
      {error && <p className="text-red-500 font-semibold z-10 relative">{error}</p>}

      {weather && !loading && (
        <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md shadow-lg rounded-2xl p-6 w-80 text-center mb-6 z-10 relative">
          <h2 className="text-2xl font-bold mb-2">{query}</h2>
          {getWeatherIcon(weather.condition.text.toLowerCase())}
          <p className="text-lg mb-2 capitalize">{weather.condition.text}</p>
          <h1 className="text-5xl font-bold mb-2">{unit === 'C' ? weather.temp_c : weather.temp_f}°{unit}</h1>
          <p>Humidity: {weather.humidity}%</p>
          <p>Wind: {unit === 'C' ? weather.wind_kph : weather.wind_mph} {unit === 'C' ? 'kph' : 'mph'}</p>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="flex gap-4 justify-center items-center overflow-x-auto w-full max-w-4xl z-10 relative">
          {forecast.map((f, i) => (
            <div key={i} className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md px-8 py-5 rounded-xl min-w-[150px] text-center">
              <p>{new Date(f.date).toLocaleDateString()}</p>
              {getWeatherIcon(f.day.condition.text.toLowerCase())}
              <p>Max: {unit === 'C' ? f.day.maxtemp_c : f.day.maxtemp_f}°</p>
              <p>Min: {unit === 'C' ? f.day.mintemp_c : f.day.mintemp_f}°</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;