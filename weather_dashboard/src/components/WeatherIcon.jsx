import { Cloud, CloudRain, Sun } from "lucide-react";

export const WeatherIcon = ({ weatherMain, size = "medium" }) => {
  const getIconSize = () => {
    switch (size) {
      case "small": return "w-6 h-6";
      case "medium": return "w-8 h-8";
      case "large": return "w-24 h-24";
      default: return "w-8 h-8";
    }
  };

  const description = weatherMain.toLowerCase();

  if (description.includes("clear") || description.includes("sunny")) {
    return <Sun className={`${getIconSize()} text-yellow-400`} />;
  } else if (description.includes("cloud")) {
    return <Cloud className={`${getIconSize()} text-gray-400`} />;
  } else if (description.includes("rain")) {
    return <CloudRain className={`${getIconSize()} text-blue-400`} />;
  }
  return <Cloud className={`${getIconSize()} text-gray-400`} />;
};