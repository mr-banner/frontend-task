import { useDispatch } from 'react-redux';
import { removeWidget } from '../../features/dashboardSlice';
import { FiX } from 'react-icons/fi';

import CloudAccounts from '../widgets/CloudAccounts';
import CloudAccountRisk from '../widgets/CloudAccountRisk';
import ImageRiskAssessment from '../widgets/ImageRiskAssessment';
import ImageSecurityIssues from '../widgets/ImageSecurityIssues';
import PlaceholderWidget from '../widgets/PlaceholderWidget';

const widgetComponents = {
  CloudAccounts,
  CloudAccountRisk,
  ImageRiskAssessment,
  ImageSecurityIssues,
  Placeholder: PlaceholderWidget,
};

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();
  const WidgetComponent = widgetComponents[widget.type] || PlaceholderWidget;

  const handleRemove = () => {
    dispatch(removeWidget({ categoryId, widgetId: widget.id }));
  };

  return (
    <div className="bg-brand-card rounded-lg shadow-md p-4 flex flex-col h-full relative group">
      <button
        onClick={handleRemove}
        className="absolute top-2 right-2 p-1 bg-gray-200 rounded-full text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
        aria-label="Remove widget"
      >
        <FiX size={16} />
      </button>
      <h3 className="font-semibold text-gray-800 mb-4">{widget.title}</h3>
      <div className="flex-grow">
        <WidgetComponent {...widget.props} message={widget.message} />
      </div>
    </div>
  );
};

export default Widget;