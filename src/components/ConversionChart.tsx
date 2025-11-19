import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { ABTestData } from '../types';

interface ConversionChartProps {
  variants: ABTestData[];
}

export default function ConversionChart({ variants }: ConversionChartProps) {
  const chartData = variants.map((v) => ({
    name: v.variant,
    'Conversion Rate': parseFloat(v.conversionRate.toFixed(2)),
    Conversions: v.conversions,
    Visitors: v.totalVisitors,
  }));

  return (
    <div className="space-y-8">
      {/* Conversion Rate Bar Chart */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-4">
          Conversion Rate by Variant
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis
              stroke="#6b7280"
              label={{
                value: 'Conversion Rate (%)',
                angle: -90,
                position: 'insideLeft',
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar
              dataKey="Conversion Rate"
              fill="#0ea5e9"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Visitors vs Conversions */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-4">
          Visitors vs Conversions
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="Visitors"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="Conversions"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
