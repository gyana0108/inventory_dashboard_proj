import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  CartesianGrid, Legend, ResponsiveContainer
} from "recharts";
import { format } from "date-fns";

export default function TimeSeriesChart({ data }) {
  // Bucket by date → { date, IN: qty, OUT: qty }
  const buckets = {};

  data.forEach(m => {
    const day = m.timestamp.slice(0, 10); // "YYYY-MM-DD"
    if (!buckets[day]) buckets[day] = { date: day, IN: 0, OUT: 0 };
    buckets[day][m.movementType] += m.quantity;
  });

  const chartData = Object.values(buckets).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  if (!chartData.length) return null;

  return (
    <div className="chart-card">
      <h3>Daily Quantity Movement</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tickFormatter={d => format(new Date(d), "MMM dd")}
                 tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={v => v.toLocaleString()} />
          <Tooltip formatter={v => v.toLocaleString()} />
          <Legend />
          <Area type="monotone" dataKey="IN"  stroke="#22c55e" fill="#bbf7d0" strokeWidth={2} />
          <Area type="monotone" dataKey="OUT" stroke="#ef4444" fill="#fecaca" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}