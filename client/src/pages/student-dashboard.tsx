import { useState } from "react";
import { BookOpen, Calendar, Users, Heart, CheckCircle, Clock, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import MarksProgressChart from "@/components/charts/marks-progress-chart";
import MentalHealthModal from "@/components/mental-health-modal";
import { currentStudentData } from "@/lib/mock-data";

export default function StudentDashboard() {
  const [isMentalHealthModalOpen, setIsMentalHealthModalOpen] = useState(false);
  
  const student = currentStudentData;

  // Calculate scholarship eligibility
  const gpaRequirementMet = student.gpa >= 3.5;
  const attendanceRequirementMet = Object.values(student.attendance).reduce((sum, att) => sum + att, 0) / Object.values(student.attendance).length >= 80;
  const communityServiceRequirementMet = student.communityServiceHours >= 20;
  const isScholarshipEligible = gpaRequirementMet && attendanceRequirementMet;

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">EduSync</span>
          </div>

          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 p-3 bg-accent text-accent-foreground rounded-lg">
              <BookOpen className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all-300">
              <Calendar className="w-5 h-5" />
              <span>Schedule</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all-300">
              <BookOpen className="w-5 h-5" />
              <span>Courses</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="border-b border-border bg-card p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">Welcome back, Sarah!</h1>
              <p className="text-muted-foreground">Track your progress and stay on top of your goals</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setIsMentalHealthModalOpen(true)}
                data-testid="button-mental-health"
                title="Mental Health Check"
              >
                <Heart className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-primary rounded-full"></div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Progress Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Attendance Progress */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Attendance Progress</h3>
                <div className="space-y-4">
                  {Object.entries(student.attendance).map(([subject, percentage]) => (
                    <div key={subject}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{subject}</span>
                        <span className="text-sm text-muted-foreground">{percentage}%</span>
                      </div>
                      <Progress 
                        value={percentage} 
                        className={`h-2 ${
                          percentage >= 90 ? '[&>div]:bg-green-500' :
                          percentage >= 80 ? '[&>div]:bg-yellow-500' :
                          '[&>div]:bg-red-500'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Marks Overview */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Marks Overview</h3>
                <MarksProgressChart />
              </CardContent>
            </Card>
          </div>

          {/* Scholarship Status */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Scholarship Eligibility</h3>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  isScholarshipEligible 
                    ? "bg-green-100 text-green-800" 
                    : "bg-orange-100 text-orange-800"
                }`}>
                  {isScholarshipEligible ? "Eligible" : "In Progress"}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    gpaRequirementMet ? "bg-green-100" : "bg-orange-100"
                  }`}>
                    {gpaRequirementMet ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : (
                      <Clock className="w-8 h-8 text-orange-600" />
                    )}
                  </div>
                  <h4 className="font-medium mb-1">GPA Requirement</h4>
                  <p className="text-sm text-muted-foreground">
                    {student.gpa}/4.0 ({gpaRequirementMet ? "Met" : "Need 3.5+"})
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    attendanceRequirementMet ? "bg-green-100" : "bg-orange-100"
                  }`}>
                    {attendanceRequirementMet ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : (
                      <Clock className="w-8 h-8 text-orange-600" />
                    )}
                  </div>
                  <h4 className="font-medium mb-1">Attendance</h4>
                  <p className="text-sm text-muted-foreground">
                    {Math.round(Object.values(student.attendance).reduce((sum, att) => sum + att, 0) / Object.values(student.attendance).length)}% 
                    ({attendanceRequirementMet ? "Met" : "Need 80%+"})
                  </p>
                </div>

                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    communityServiceRequirementMet ? "bg-green-100" : "bg-orange-100"
                  }`}>
                    {communityServiceRequirementMet ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : (
                      <Clock className="w-8 h-8 text-orange-600" />
                    )}
                  </div>
                  <h4 className="font-medium mb-1">Community Service</h4>
                  <p className="text-sm text-muted-foreground">
                    {student.communityServiceHours}/20 hours
                  </p>
                </div>
              </div>

              {!communityServiceRequirementMet && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900 mb-1">Merit Scholarship Available</h4>
                      <p className="text-sm text-blue-700">
                        Complete {20 - student.communityServiceHours} more hours of community service to unlock a $2,500 merit scholarship for next semester.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="ghost" 
                  className="p-4 h-auto flex-col space-y-2 hover-scale transition-all-300"
                  data-testid="button-schedule-meeting"
                >
                  <Calendar className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">Schedule Meeting</span>
                </Button>
                <Button 
                  variant="ghost" 
                  className="p-4 h-auto flex-col space-y-2 hover-scale transition-all-300"
                  onClick={() => setIsMentalHealthModalOpen(true)}
                  data-testid="button-mental-health-quick"
                >
                  <Heart className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">Mental Health</span>
                </Button>
                <Button 
                  variant="ghost" 
                  className="p-4 h-auto flex-col space-y-2 hover-scale transition-all-300"
                  data-testid="button-view-grades"
                >
                  <BookOpen className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">View Grades</span>
                </Button>
                <Button 
                  variant="ghost" 
                  className="p-4 h-auto flex-col space-y-2 hover-scale transition-all-300"
                  data-testid="button-study-groups"
                >
                  <Users className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">Study Groups</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <MentalHealthModal
        isOpen={isMentalHealthModalOpen}
        onClose={() => setIsMentalHealthModalOpen(false)}
      />
    </div>
  );
}
