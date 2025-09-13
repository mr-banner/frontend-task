import { useSelector } from 'react-redux';
import Category from './Category';
import DashboardHeader from './DashboardHeader';

const Dashboard = () => {
  const categories = useSelector((state) => state.dashboard.categories);

  return (
    <div className="space-y-8">
        <DashboardHeader />
        {categories.map((category) => (
            <Category key={category.id} category={category} />
        ))}
    </div>
  );
};

export default Dashboard;