import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = { IN: "#22c55e", OUT: "#ef4444" };

export default function InOutPieChart({ data }) {
  // Aggregate totals
  const totals = data.reduce(
    (acc, m) => {
      acc[m.movementType] = (acc[m.movementType] || 0) + m.quantity;
      return acc;
    },
    {}
  );

  const chartData = Object.entries(totals).map(([name, value]) => ({ name, value }));

  if (!chartData.length) return null;

  return (
    <div className="chart-card">
      <h3>IN vs OUT (Total Quantity)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name"
               cx="50%" cy="50%" outerRadius={100} label={({ name, percent }) =>
                 `${name}: ${(percent * 100).toFixed(1)}%`}>
            {chartData.map(entry => (
              <Cell key={entry.name} fill={COLORS[entry.name] ?? "#8884d8"} />
            ))}
          </Pie>
          <Tooltip formatter={v => v.toLocaleString()} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}