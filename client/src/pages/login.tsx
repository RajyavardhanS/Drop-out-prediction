import { useState } from "react";
import { useLocation } from "wouter";
import { BookOpen, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<"student" | "faculty" | null>(null);
  const [, setLocation] = useLocation();

  const handleLogin = () => {
    if (!selectedRole) {
      alert("Please select your role first");
      return;
    }
    
    if (selectedRole === "faculty") {
      setLocation("/faculty");
    } else {
      setLocation("/student");
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8 animate-float">
          <div className="w-16 h-16 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-blue mb-2">VidyutX</h1>
          <p className="text-black">AI-based drop-out prediction and counseling system</p>
        </div>

        {/* Login Form */}
        <div className="glass-effect rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Welcome Back
          </h2>

          {/* Role Selection */}
          <div className="mb-6">
            <Label className="text-sm font-medium text-gray-700 mb-3 block">
              I am a:
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                data-testid="role-student"
                onClick={() => setSelectedRole("student")}
                className={`p-4 border-2 rounded-lg text-center transition-all-300 ${
                  selectedRole === "student"
                    ? "border-primary bg-blue-50"
                    : "border-border bg-white hover:border-primary hover:bg-blue-50"
                }`}
              >
                <User className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                <div className="font-medium text-gray-900">Student</div>
              </button>
              <button
                data-testid="role-faculty"
                onClick={() => setSelectedRole("faculty")}
                className={`p-4 border-2 rounded-lg text-center transition-all-300 ${
                  selectedRole === "faculty"
                    ? "border-primary bg-blue-50"
                    : "border-border bg-white hover:border-primary hover:bg-blue-50"
                }`}
              >
                <Building className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                <div className="font-medium text-gray-900">Faculty</div>
              </button>
            </div>
          </div>

          {/* Login Form Fields */}
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Email</Label>
              <Input
                data-testid="input-email"
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-primary transition-all-300 mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Password</Label>
              <Input
                data-testid="input-password"
                type="password"
                placeholder="Enter your password"
                className="w-full p-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-primary transition-all-300 mt-1"
              />
            </div>
            <Button
              data-testid="button-signin"
              onClick={handleLogin}
              className="w-full bg-primary text-primary-foreground p-3 rounded-lg font-medium hover:opacity-90 transition-all-300 hover-scale"
            >
              Sign In
            </Button>
          </div>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary">
              Forgot your password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
