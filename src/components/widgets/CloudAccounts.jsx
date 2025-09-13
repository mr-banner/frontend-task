import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Connected', value: 2 },
  { name: 'Not Connected', value: 2 },
];
const COLORS = ['#4e73df', '#e3e6f0']; // Blue and Light Gray

const CloudAccounts = () => {
  return (
    <div className="flex items-center justify-around h-full">
      <div className="relative w-40 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              startAngle={90}
              endAngle={450}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">2</span>
            <span className="text-sm text-gray-500">Total</span>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((entry, index) => (
          <div key={index} className="flex items-center">
            <span style={{ backgroundColor: COLORS[index] }} className="w-3 h-3 rounded-full mr-2"></span>
            <span>{entry.name} ({entry.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CloudAccounts;