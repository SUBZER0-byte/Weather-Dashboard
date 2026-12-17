import { Calendar, Wind, Droplets, Eye, Gauge } from "lucide-react";
import { WeatherIcon } from "./WeatherIcon";
import { TemperatureConverter } from "./TemperatureConverter";

export const WeatherDisplay = ({ weather, forecast, isCelsius }) => {
  const getDailyForecast = () => {
    if (!forecast) return [];
    
    const dailyData = {};
    forecast.list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!dailyData[date]) {
        dailyData[date] = item;
      }
    });
    
    const today = new Date().toLocaleDateString();
    return Object.values(dailyData).filter(item => {
      const itemDate = new Date(item.dt * 1000).toLocaleDateString();
      return itemDate !== today;
    }).slice(0, 5);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const dailyForecast = getDailyForecast();

  return (
    <div className="space-y-4">
      {/* Main Weather Card */}
      <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {weather.name}, {weather.sys.country}
        </h2>
        <p className="text-gray-600 text-lg mb-4 capitalize">{weather.weather[0].description}</p>

        <div className="flex justify-center mb-4">
          <WeatherIcon weatherMain={weather.weather[0].main} size="large" />
        </div>

        <div className="text-6xl font-bold text-blue-600 mb-2">
          <TemperatureConverter temp={weather.main.temp} isCelsius={isCelsius} />
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6 text-sm">
          <div className="bg-white/50 rounded-lg p-3">
            <p className="text-gray-600 text-xs font-semibold mb-1">Feels Like</p>
            <p className="text-xl font-bold text-gray-800">
              <TemperatureConverter temp={weather.main.feels_like} isCelsius={isCelsius} />
            </p>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <p className="text-gray-600 text-xs font-semibold mb-1">High / Low</p>
            <p className="text-xl font-bold text-gray-800">
              <TemperatureConverter temp={weather.main.temp_max} isCelsius={isCelsius} /> / {" "}
              <TemperatureConverter temp={weather.main.temp_min} isCelsius={isCelsius} />
            </p>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <p className="text-gray-600 text-xs font-semibold mb-1">Humidity</p>
            <p className="text-xl font-bold text-gray-800">{weather.main.humidity}%</p>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      {forecast && dailyForecast.length > 0 && (
        <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-6 h-6 text-blue-500" />
            <h3 className="text-xl font-bold text-gray-800">5-Day Forecast</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
            {dailyForecast.map((day, index) => (
              <div key={index} className="bg-white/50 rounded-xl p-3 text-center">
                <p className="font-semibold text-gray-800 mb-1 text-sm">
                  {formatDate(day.dt)}
                </p>
                <div className="flex justify-center mb-1">
                  <WeatherIcon weatherMain={day.weather[0].main} size="small" />
                </div>
                <p className="text-xs text-gray-600 capitalize mb-1">
                  {day.weather[0].description}
                </p>
                <div className="flex justify-center gap-1">
                  <span className="text-sm font-bold text-blue-600">
                    <TemperatureConverter temp={day.main.temp_max} isCelsius={isCelsius} />
                  </span>
                  <span className="text-sm font-bold text-gray-500">
                    <TemperatureConverter temp={day.main.temp_min} isCelsius={isCelsius} />
                  </span>
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  Humidity: {day.main.humidity}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-4 text-center">
          <Wind className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-gray-600 text-xs font-semibold mb-1">Wind Speed</p>
          <p className="text-lg font-bold text-gray-800">{weather.wind.speed} m/s</p>
        </div>

        <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-4 text-center">
          <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-gray-600 text-xs font-semibold mb-1">Pressure</p>
          <p className="text-lg font-bold text-gray-800">{weather.main.pressure} hPa</p>
        </div>

        <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-4 text-center">
          <Eye className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-gray-600 text-xs font-semibold mb-1">Visibility</p>
          <p className="text-lg font-bold text-gray-800">{(weather.visibility / 1000).toFixed(1)} km</p>
        </div>

        <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-4 text-center">
          <Gauge className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-gray-600 text-xs font-semibold mb-1">Cloudiness</p>
          <p className="text-lg font-bold text-gray-800">{weather.clouds.all}%</p>
        </div>
      </div>
    </div>
  );
};