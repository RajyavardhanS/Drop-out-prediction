import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface MentalHealthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MentalHealthModal({ isOpen, onClose }: MentalHealthModalProps) {
  const [formData, setFormData] = useState({
    mood: "",
    sleep: "",
    stress: "",
    resources: "",
    comments: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Process mental health questionnaire responses
    console.log("Mental health response:", formData);
    
    // Check for concerning responses that might need immediate attention
    const concerningResponses = [
      formData.mood === "very-difficult",
      formData.sleep === "very-poorly",
      formData.stress === "overwhelming",
      formData.resources === "yes-immediately"
    ];
    
    if (concerningResponses.some(Boolean)) {
      alert("Thank you for your response. Based on your answers, we recommend connecting with our mental health resources. A counselor will reach out to you within 24 hours.");
    } else {
      alert("Thank you for completing the mental health check-in. Your responses have been recorded.");
    }
    
    onClose();
    setFormData({ mood: "", sleep: "", stress: "", resources: "", comments: "" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Mental Health Check-in</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <p className="text-muted-foreground">
            Your well-being matters to us. Please take a moment to complete this brief check-in.
          </p>
          
          {/* Question 1 */}
          <div className="space-y-3">
            <Label className="font-medium">1. How would you rate your overall mood this week?</Label>
            <RadioGroup 
              value={formData.mood} 
              onValueChange={(value) => setFormData({ ...formData, mood: value })}
              data-testid="radio-mood"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="excellent" id="mood-excellent" />
                <Label htmlFor="mood-excellent" className="text-sm">Excellent - I've been feeling great!</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="good" id="mood-good" />
                <Label htmlFor="mood-good" className="text-sm">Good - Generally positive</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="neutral" id="mood-neutral" />
                <Label htmlFor="mood-neutral" className="text-sm">Neutral - Neither good nor bad</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="difficult" id="mood-difficult" />
                <Label htmlFor="mood-difficult" className="text-sm">Difficult - Struggling a bit</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="very-difficult" id="mood-very-difficult" />
                <Label htmlFor="mood-very-difficult" className="text-sm">Very Difficult - Really struggling</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Question 2 */}
          <div className="space-y-3">
            <Label className="font-medium">2. How well have you been sleeping?</Label>
            <RadioGroup 
              value={formData.sleep} 
              onValueChange={(value) => setFormData({ ...formData, sleep: value })}
              data-testid="radio-sleep"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="very-well" id="sleep-very-well" />
                <Label htmlFor="sleep-very-well" className="text-sm">Very well - 7-9 hours, feeling rested</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fairly-well" id="sleep-fairly-well" />
                <Label htmlFor="sleep-fairly-well" className="text-sm">Fairly well - Some restful nights</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="poorly" id="sleep-poorly" />
                <Label htmlFor="sleep-poorly" className="text-sm">Poorly - Trouble falling/staying asleep</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="very-poorly" id="sleep-very-poorly" />
                <Label htmlFor="sleep-very-poorly" className="text-sm">Very poorly - Significant sleep issues</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Question 3 */}
          <div className="space-y-3">
            <Label className="font-medium">3. How manageable has your stress level been?</Label>
            <RadioGroup 
              value={formData.stress} 
              onValueChange={(value) => setFormData({ ...formData, stress: value })}
              data-testid="radio-stress"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="very-manageable" id="stress-very-manageable" />
                <Label htmlFor="stress-very-manageable" className="text-sm">Very manageable - I feel in control</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="manageable" id="stress-manageable" />
                <Label htmlFor="stress-manageable" className="text-sm">Manageable - Some challenging moments</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="challenging" id="stress-challenging" />
                <Label htmlFor="stress-challenging" className="text-sm">Challenging - Often feeling overwhelmed</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="overwhelming" id="stress-overwhelming" />
                <Label htmlFor="stress-overwhelming" className="text-sm">Overwhelming - Hard to cope</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Question 4 */}
          <div className="space-y-3">
            <Label className="font-medium">4. Are you interested in connecting with mental health resources?</Label>
            <RadioGroup 
              value={formData.resources} 
              onValueChange={(value) => setFormData({ ...formData, resources: value })}
              data-testid="radio-resources"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes-immediately" id="resources-yes-immediately" />
                <Label htmlFor="resources-yes-immediately" className="text-sm">Yes, I'd like to connect immediately</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes-information" id="resources-yes-information" />
                <Label htmlFor="resources-yes-information" className="text-sm">Yes, I'd like more information</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="maybe-later" id="resources-maybe-later" />
                <Label htmlFor="resources-maybe-later" className="text-sm">Maybe, ask me again later</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no-thanks" id="resources-no-thanks" />
                <Label htmlFor="resources-no-thanks" className="text-sm">No thanks, I'm managing well</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Additional Comments */}
          <div className="space-y-3">
            <Label className="font-medium">5. Any additional thoughts or concerns? (Optional)</Label>
            <Textarea
              rows={3}
              placeholder="Share anything else on your mind..."
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              data-testid="textarea-comments"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              className="flex-1"
              data-testid="button-cancel-mental-health"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              data-testid="button-submit-mental-health"
            >
              Submit Check-in
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
