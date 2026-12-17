export const LoadingState = () => {
  return (
    <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-8 text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      <p className="text-gray-700 mt-4 font-semibold">Loading weather data...</p>
    </div>
  );
};