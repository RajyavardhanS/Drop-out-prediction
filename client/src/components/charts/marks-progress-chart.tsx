import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { marksProgressData } from "@/lib/mock-data";

export default function MarksProgressChart() {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={marksProgressData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="subject" />
          <YAxis />
          <Tooltip />
          <Area 
            type="monotone" 
            dataKey="current" 
            stackId="1"
            stroke="hsl(221, 83%, 53%)" 
            fill="hsl(221, 83%, 53%)"
            fillOpacity={0.6}
            name="Current Marks"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
