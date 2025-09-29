import { useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { studentsData } from "@/lib/mock-data";

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: string | null;
}

export default function ScheduleModal({ isOpen, onClose, studentId }: ScheduleModalProps) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    type: "",
    priority: "",
    notes: "",
  });

  const student = studentId ? studentsData.find(s => s.id === studentId) : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Scheduling session:", { studentId, ...formData });
    onClose();
    // Reset form
    setFormData({ date: "", time: "", type: "", priority: "", notes: "" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule Counselling Session</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Student</Label>
            <Input
              value={student ? `${student.name} (ID: ${student.id})` : ""}
              className="w-full p-3 bg-muted mt-1"
              readOnly
              data-testid="input-student-name"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium">Date</Label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-3 mt-1"
                required
                data-testid="input-date"
              />
            </div>
            <div>
              <Label className="text-sm font-medium">Time</Label>
              <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                <SelectTrigger className="w-full p-3 mt-1" data-testid="select-time">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00">09:00 AM</SelectItem>
                  <SelectItem value="10:00">10:00 AM</SelectItem>
                  <SelectItem value="11:00">11:00 AM</SelectItem>
                  <SelectItem value="14:00">02:00 PM</SelectItem>
                  <SelectItem value="15:00">03:00 PM</SelectItem>
                  <SelectItem value="16:00">04:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Session Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger className="w-full p-3 mt-1" data-testid="select-session-type">
                <SelectValue placeholder="Select session type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="academic">Academic Counselling</SelectItem>
                <SelectItem value="career">Career Guidance</SelectItem>
                <SelectItem value="personal">Personal Support</SelectItem>
                <SelectItem value="financial">Financial Aid Discussion</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">Priority</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger className="w-full p-3 mt-1" data-testid="select-priority">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="urgent">Urgent (High Risk)</SelectItem>
                <SelectItem value="moderate">Moderate (Medium Risk)</SelectItem>
                <SelectItem value="routine">Routine (Low Risk)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">Notes</Label>
            <Textarea
              rows={3}
              placeholder="Additional notes or concerns..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full p-3 mt-1"
              data-testid="textarea-notes"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              data-testid="button-schedule-session"
            >
              Schedule Session
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
