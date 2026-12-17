export const TemperatureConverter = ({ temp, isCelsius }) => {
  const convertTemp = (temp) => {
    if (isCelsius) return Math.round(temp);
    return Math.round((temp * 9) / 5 + 32);
  };

  const tempUnit = isCelsius ? "°C" : "°F";

  return (
    <>
      {convertTemp(temp)}
      {tempUnit}
    </>
  );
};