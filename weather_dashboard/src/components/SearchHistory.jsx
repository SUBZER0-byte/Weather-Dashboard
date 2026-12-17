import { Clock, Trash2 } from "lucide-react";

export const SearchHistory = ({ searchHistory, onHistoryClick, onRemoveHistory, onClearAll }) => {
  return (
    <div className="lg:w-72">
      <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-4 sticky top-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-500" />
            <h3 className="text-lg font-bold text-gray-800">
              Search History ({searchHistory.length})
            </h3>
          </div>
          {searchHistory.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors duration-200"
            >
              Clear All
            </button>
          )}
        </div>

        {searchHistory.length === 0 ? (
          <div className="text-center py-6">
            <Clock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600 text-sm font-medium">No search history yet</p>
            <p className="text-gray-500 text-xs mt-1">Your recent searches will appear here</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {searchHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => onHistoryClick(item.location)}
                className="bg-white/50 rounded-lg p-3 cursor-pointer hover:bg-white/70 transition-all duration-200 group"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors duration-200">
                      {item.location}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.timestamp}
                    </p>
                  </div>
                  <button
                    onClick={(e) => onRemoveHistory(item.id, e)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-red-100 rounded text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};