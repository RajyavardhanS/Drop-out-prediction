import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { dropoutTrendData } from "@/lib/mock-data";

export default function DropoutTrendChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={dropoutTrendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="high" 
            stroke="#ef4444" 
            strokeWidth={2}
            name="High Risk"
          />
          <Line 
            type="monotone" 
            dataKey="medium" 
            stroke="#f59e0b" 
            strokeWidth={2}
            name="Medium Risk"
          />
          <Line 
            type="monotone" 
            dataKey="low" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Low Risk"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
