import { Cloud } from "lucide-react";

export const EmptyState = ({ type = "initial" }) => {
  const getMessage = () => {
    switch (type) {
      case "initial":
        return {
          title: "Search for a location to see weather",
          subtitle: "Try searching for a city or country"
        };
      case "noData":
        return {
          title: "No weather data to display",
          subtitle: "Search for a location to see current weather"
        };
      default:
        return {
          title: "Search for a location to see weather",
          subtitle: "Try searching for a city or country"
        };
    }
  };

  const message = getMessage();

  return (
    <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-8 text-center">
      <Cloud className="w-12 h-12 text-gray-400 mx-auto mb-3" />
      <p className="text-gray-700 font-semibold">{message.title}</p>
      <p className="text-gray-600 text-sm mt-2">{message.subtitle}</p>
    </div>
  );
};