import { useState } from "react";
import { Search, AlertCircle } from "lucide-react";

export const SearchBar = ({ searchInput, onSearch, onInputChange, error }) => {
  const [searchError, setSearchError] = useState("");

  const validateSearchInput = (input) => {
    const trimmedInput = input.trim();
    
    if (!trimmedInput) {
      return "Please enter a location to search";
    }
    
    if (trimmedInput.length < 2) {
      return "Location should be at least 2 characters long";
    }
    
    const validTextRegex = /[a-zA-Z\u0080-\u024F]+/;
    if (!validTextRegex.test(trimmedInput)) {
      return "Please enter a valid location name";
    }
    
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setSearchError("");
    
    const validationError = validateSearchInput(searchInput);
    if (validationError) {
      setSearchError(validationError);
      return;
    }
    
    onSearch(searchInput);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    onInputChange(value);
    if (searchError) {
      setSearchError("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg">
        <div className="flex gap-2 p-2">
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            placeholder="Search for a location..."
            className="flex-1 bg-transparent text-gray-800 placeholder-gray-600 outline-none px-4 py-2 font-medium"
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </div>
      
      {searchError && (
        <div className="mt-3 bg-red-50/80 backdrop-blur-md border border-red-200 rounded-xl shadow-lg p-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <p className="text-red-700 text-sm font-medium">{searchError}</p>
        </div>
      )}
    </form>
  );
};