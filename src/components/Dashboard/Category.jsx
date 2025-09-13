import { useState } from 'react';
import Widget from './Widget';
import AddWidgetButton from './AddWidgetButton';
import AddWidgetModal from '../Modal/AddWidgetModal';

const Category = ({ category }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">{category.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.widgets.map((widget) => (
          <Widget key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        <AddWidgetButton onClick={() => setIsModalOpen(true)} />
      </div>
      {isModalOpen && (
        <AddWidgetModal
          categoryId={category.id}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
};

export default Category;