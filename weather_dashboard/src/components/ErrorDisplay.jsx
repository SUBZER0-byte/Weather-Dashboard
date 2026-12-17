import { AlertCircle } from "lucide-react";

export const ErrorDisplay = ({ message }) => {
  return (
    <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg mb-4 p-4 border-red-300 bg-red-50/30 flex items-center gap-2">
      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
      <p className="text-red-700 font-semibold">{message}</p>
    </div>
  );
};