import { FiPlus } from 'react-icons/fi';

const AddWidgetButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center bg-white border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-brand-primary hover:text-brand-primary transition-colors min-h-[250px]"
    >
      <FiPlus className="mr-2" />
      Add Widget
    </button>
  );
};

export default AddWidgetButton;