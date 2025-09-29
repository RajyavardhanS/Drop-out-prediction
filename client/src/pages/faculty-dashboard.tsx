import { useState } from "react";
import { BookOpen, BarChart3, Users, Calendar, AlertTriangle, Info, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DropoutTrendChart from "@/components/charts/dropout-trend-chart";
import RiskDistributionChart from "@/components/charts/risk-distribution-chart";
import StudentRiskCard from "@/components/student-risk-card";
import ScheduleModal from "@/components/schedule-modal";
import { studentsData, statsData } from "@/lib/mock-data";

export default function FacultyDashboard() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  const handleScheduleSession = (studentId: string) => {
    setSelectedStudentId(studentId);
    setIsScheduleModalOpen(true);
  };

  const highRiskStudents = studentsData.filter(s => s.riskLevel === "high");
  const mediumRiskStudents = studentsData.filter(s => s.riskLevel === "medium");
  const lowRiskStudents = studentsData.filter(s => s.riskLevel === "low");

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">VidyutX</span>
          </div>

          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 p-3 bg-accent text-accent-foreground rounded-lg">
              <BarChart3 className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all-300">
              <Users className="w-5 h-5" />
              <span>Students</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all-300">
              <Calendar className="w-5 h-5" />
              <span>Schedule</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="border-b border-border bg-card p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">Faculty Dashboard</h1>
              <p className="text-muted-foreground">Monitor student progress and schedule interventions</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Info className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-primary rounded-full"></div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="hover-lift transition-all-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-semibold" data-testid="stat-total-students">
                      {statsData.totalStudents}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift transition-all-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High Risk</p>
                    <p className="text-2xl font-semibold text-red-600" data-testid="stat-high-risk">
                      {statsData.highRisk}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift transition-all-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Medium Risk</p>
                    <p className="text-2xl font-semibold text-orange-600" data-testid="stat-medium-risk">
                      {statsData.mediumRisk}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Info className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift transition-all-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Low Risk</p>
                    <p className="text-2xl font-semibold text-green-600" data-testid="stat-low-risk">
                      {statsData.lowRisk}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Dropout Risk Trends</h3>
                <DropoutTrendChart />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
                <RiskDistributionChart />
              </CardContent>
            </Card>
          </div>

          {/* Student Cards */}
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">High-Risk Students</h3>
                <Button variant="link" className="text-sm text-primary hover:underline">
                  View All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {highRiskStudents.map((student) => (
                  <StudentRiskCard
                    key={student.id}
                    student={student}
                    onScheduleSession={handleScheduleSession}
                  />
                ))}
                {mediumRiskStudents.slice(0, 1).map((student) => (
                  <StudentRiskCard
                    key={student.id}
                    student={student}
                    onScheduleSession={handleScheduleSession}
                  />
                ))}
                {lowRiskStudents.slice(0, 1).map((student) => (
                  <StudentRiskCard
                    key={student.id}
                    student={student}
                    onScheduleSession={handleScheduleSession}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        studentId={selectedStudentId}
      />
    </div>
  );
}
