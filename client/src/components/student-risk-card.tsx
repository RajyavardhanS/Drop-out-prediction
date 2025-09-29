import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Student } from "@shared/schema";

interface StudentRiskCardProps {
  student: Student;
  onScheduleSession: (studentId: string) => void;
}

export default function StudentRiskCard({ student, onScheduleSession }: StudentRiskCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case "high": return "red";
      case "medium": return "orange";
      case "low": return "green";
      default: return "gray";
    }
  };

  const color = getRiskColor(student.riskLevel);
  const initials = student.name.split(" ").map(n => n[0]).join("");

  return (
    <div className={`p-4 border rounded-lg hover-lift transition-all-300 bg-${color}-50 border-${color}-200`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 bg-${color}-100 rounded-full flex items-center justify-center`}>
            <span className={`text-sm font-medium text-${color}-700`}>{initials}</span>
          </div>
          <div>
            <h4 className={`font-medium text-${color}-900`} data-testid={`student-name-${student.id}`}>
              {student.name}
            </h4>
            <p className={`text-sm text-${color}-600`} data-testid={`student-id-${student.id}`}>
              ID: {student.id}
            </p>
          </div>
        </div>
        <div className={`w-3 h-3 bg-${color}-500 rounded-full`}></div>
      </div>
      
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className={`text-sm text-${color}-700`}>Dropout Risk</span>
          <span className={`text-sm font-medium text-${color}-900`} data-testid={`dropout-probability-${student.id}`}>
            {student.dropoutProbability}%
          </span>
        </div>
        <Progress 
          value={student.dropoutProbability} 
          className={`h-2 [&>div]:bg-${color}-500`}
        />
      </div>

      <div className="mb-4">
        <p className={`text-sm text-${color}-700 mb-2`}>Predicted Reasons:</p>
        <div className="space-y-1">
          {student.reasons.map((reason, index) => (
            <Badge 
              key={index}
              variant="secondary"
              className={`bg-${color}-200 text-${color}-800 hover:bg-${color}-300`}
            >
              {reason}
            </Badge>
          ))}
        </div>
      </div>

      <Button
        onClick={() => onScheduleSession(student.id)}
        disabled={student.riskLevel === "low"}
        className={`w-full text-sm font-medium transition-colors ${
          student.riskLevel === "low"
            ? "opacity-50 cursor-not-allowed"
            : `bg-${color}-600 text-white hover:bg-${color}-700`
        }`}
        data-testid={`schedule-counselling-${student.id}`}
      >
        {student.riskLevel === "low" ? "No Action Needed" : "Schedule Counselling"}
      </Button>
    </div>
  );
}
