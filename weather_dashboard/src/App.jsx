import { useState, useEffect } from "react";
import { SearchHistory } from "./components/SearchHistory";
import { SearchBar } from "./components/SearchBar";
import { WeatherDisplay } from "./components/WeatherDisplay";
import { LoadingState } from "./components/LoadingState";
import { ErrorDisplay } from "./components/ErrorDisplay";
import { EmptyState } from "./components/EmptyState";
import { useWeatherData } from "./hooks/useWeatherData";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useSearchHistory } from "./hooks/useSearchHistory";

const STORAGE_KEYS = {
  SEARCH_HISTORY: 'weatherSearchHistory',
  TEMP_UNIT: 'weatherTempUnit',
  LAST_LOCATION: 'weatherLastLocation'
};

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [isCelsius, setIsCelsius] = useState(true);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const { searchHistory, addToSearchHistory, removeFromHistory, clearAllHistory } = useSearchHistory();
  const { saveToStorage, loadFromStorage } = useLocalStorage();
  const { weather, forecast, loading, error, fetchWeatherData, setError } = useWeatherData();

  useEffect(() => {
    const loadInitialData = () => {
      try {
        const savedHistory = loadFromStorage(STORAGE_KEYS.SEARCH_HISTORY);
        if (savedHistory && Array.isArray(savedHistory) && savedHistory.length > 0) {
        }

        const savedUnit = loadFromStorage(STORAGE_KEYS.TEMP_UNIT);
        if (savedUnit) {
          setIsCelsius(savedUnit === 'celsius');
        }

        const lastLocation = loadFromStorage(STORAGE_KEYS.LAST_LOCATION);
        if (lastLocation) {
          setSearchInput(lastLocation);
          fetchWeatherData(lastLocation);
        } else {
          setIsFirstLoad(true);
          setSearchInput("");
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
        setIsFirstLoad(true);
        setSearchInput("");
      }
    };

    loadInitialData();
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TEMP_UNIT, isCelsius ? 'celsius' : 'fahrenheit');
  }, [isCelsius]);

  const handleSearch = (location) => {
    fetchWeatherData(location);
    addToSearchHistory(location);
    setSearchInput(location);
    saveToStorage(STORAGE_KEYS.LAST_LOCATION, location);
  };

  const handleHistoryClick = (location) => {
    setSearchInput(location);
    setError("");
    fetchWeatherData(location);
  };

  const handleTempUnitToggle = () => {
    setIsCelsius(!isCelsius);
  };

  const handleInputChange = (value) => {
    setSearchInput(value);
    setError("");
  };

  const getBackgroundClass = () => {
    if (!weather) return "bg-gradient-to-br from-blue-400 via-blue-300 to-cyan-200";

    const description = weather.weather[0].main.toLowerCase();

    if (description.includes("clear") || description.includes("sunny")) {
      return "bg-gradient-to-br from-blue-400 via-blue-300 to-cyan-200";
    } else if (description.includes("cloud")) {
      return "bg-gradient-to-br from-gray-400 via-gray-300 to-gray-200";
    } else if (description.includes("rain")) {
      return "bg-gradient-to-br from-slate-600 via-slate-500 to-slate-400";
    } else if (description.includes("snow")) {
      return "bg-gradient-to-br from-blue-200 via-white to-blue-100";
    } else if (description.includes("thunder") || description.includes("storm")) {
      return "bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600";
    }
    return "bg-gradient-to-br from-blue-400 via-blue-300 to-cyan-200";
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 ${getBackgroundClass()} p-4`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4">
        {/* Main Content - Left Side */}
        <div className="flex-1">
          {/* Header with Temperature Toggle */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">Weather</h1>
            <button
              onClick={handleTempUnitToggle}
              className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg text-white px-6 py-2 font-semibold hover:bg-white/40 transition-all duration-300 transform hover:scale-105"
            >
              {isCelsius ? "Switch to Fahrenheit" : "Switch to Celsius"}
            </button>
          </div>

          <SearchBar
            searchInput={searchInput}
            onSearch={handleSearch}
            onInputChange={handleInputChange}
            error={error}
          />

          {loading && <LoadingState />}
          
          {error && !loading && <ErrorDisplay message={error} />}

          {weather && !loading && (
            <WeatherDisplay
              weather={weather}
              forecast={forecast}
              isCelsius={isCelsius}
            />
          )}

          {!weather && !loading && !error && isFirstLoad && (
            <EmptyState type="initial" />
          )}

          {!weather && !loading && !error && !isFirstLoad && (
            <EmptyState type="noData" />
          )}
        </div>

        {/* Search History - Right Side */}
        <SearchHistory
          searchHistory={searchHistory}
          onHistoryClick={handleHistoryClick}
          onRemoveHistory={removeFromHistory}
          onClearAll={clearAllHistory}
        />
      </div>
    </div>
  );
}

export default App;