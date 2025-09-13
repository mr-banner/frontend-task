import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Passed', value: 7253, color: '#1cc88a' }, // Green
  { name: 'Warning', value: 681, color: '#f6c23e' }, // Yellow
  { name: 'Failed', value: 1089, color: '#e74a3b' }, // Red
  { name: 'Not available', value: 36, color: '#e3e6f0' }, // Gray
];

const total = data.reduce((sum, item) => sum + item.value, 0);

const CloudAccountRisk = () => {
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
              {data.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">{total}</span>
            <span className="text-sm text-gray-500">Total</span>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center text-sm">
            <span style={{ backgroundColor: entry.color }} className="w-3 h-3 rounded-full mr-2"></span>
            <span>{entry.name} ({entry.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CloudAccountRisk;