import { useState, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEYS = {
  SEARCH_HISTORY: 'weatherSearchHistory'
};

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState([]);
  const { saveToStorage, loadFromStorage } = useLocalStorage();

  useEffect(() => {
    const savedHistory = loadFromStorage(STORAGE_KEYS.SEARCH_HISTORY);
    if (savedHistory && Array.isArray(savedHistory) && savedHistory.length > 0) {
      setSearchHistory(savedHistory);
    }
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SEARCH_HISTORY, searchHistory);
  }, [searchHistory]);

  const addToSearchHistory = (location) => {
    const cleanLocation = location.trim();
    if (!cleanLocation) return;

    const timestamp = new Date().toLocaleString();
    const newSearch = {
      location: cleanLocation,
      timestamp: timestamp,
      id: Date.now() + Math.random()
    };

    setSearchHistory(prev => {
      const filtered = prev.filter(item => 
        item.location.toLowerCase() !== cleanLocation.toLowerCase()
      );
      return [newSearch, ...filtered].slice(0, 10);
    });
  };

  const removeFromHistory = (id, e) => {
    if (e) e.stopPropagation();
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearAllHistory = () => {
    setSearchHistory([]);
  };

  return {
    searchHistory,
    addToSearchHistory,
    removeFromHistory,
    clearAllHistory
  };
};