import chartPlaceholder from '../../assets/chart-placeholder.svg';

const PlaceholderWidget = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
        <img src={chartPlaceholder} alt="No data" className="w-16 h-16 mb-4" />
        <p>{message || "No data available."}</p>
    </div>
  );
};

export default PlaceholderWidget;