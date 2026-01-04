import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Target, Plus, TrendingUp, Calendar, Award } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
}

interface SavingsGoalsProps {
  goals: Goal[];
  totalSavings: number;
}

export function SavingsGoals({ goals, totalSavings }: SavingsGoalsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    name: "",
    target: "",
    deadline: ""
  });

  const handleCreateGoal = () => {
    if (!newGoal.name || !newGoal.target || !newGoal.deadline) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("New goal created successfully!");
    setIsDialogOpen(false);
    setNewGoal({ name: "", target: "", deadline: "" });
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const calculateMonthsRemaining = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const months = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30));
    return months;
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl text-gray-900 mb-2">Savings Goals</h2>
          <p className="text-gray-600">Track and achieve your financial milestones</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Savings Goal</DialogTitle>
              <DialogDescription>
                Set a new financial goal to keep yourself motivated
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goal-name">Goal Name</Label>
                <Input
                  id="goal-name"
                  placeholder="e.g., Emergency Fund"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-target">Target Amount (₹)</Label>
                <Input
                  id="goal-target"
                  type="number"
                  placeholder="50000"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-deadline">Target Date</Label>
                <Input
                  id="goal-deadline"
                  type="month"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateGoal}>Create Goal</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Savings</p>
                <p className="text-2xl text-gray-900">₹{totalSavings.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Goals</p>
                <p className="text-2xl text-gray-900">{goals.length}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Goals Achieved</p>
                <p className="text-2xl text-gray-900">
                  {goals.filter(g => g.current >= g.target).length}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const progress = calculateProgress(goal.current, goal.target);
          const isCompleted = goal.current >= goal.target;
          const monthsRemaining = calculateMonthsRemaining(goal.deadline);

          return (
            <Card key={goal.id} className={isCompleted ? "border-green-300 bg-green-50/30" : ""}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {goal.name}
                      {isCompleted && <Award className="w-5 h-5 text-green-600" />}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Calendar className="w-4 h-4" />
                      Target: {goal.deadline}
                      {!isCompleted && monthsRemaining > 0 && (
                        <span className="text-orange-600">({monthsRemaining} months remaining)</span>
                      )}
                    </CardDescription>
                  </div>
                  {isCompleted && (
                    <div className="text-green-600 text-sm px-3 py-1 bg-green-100 rounded-full">
                      Completed!
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="text-gray-900">{progress.toFixed(1)}%</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                {/* Amount Details */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-sm text-gray-600">Current</p>
                    <p className="text-xl text-teal-600">₹{goal.current.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Target</p>
                    <p className="text-xl text-gray-900">₹{goal.target.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                {/* Remaining Amount */}
                {!isCompleted && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Amount Remaining</p>
                    <p className="text-lg text-blue-600">
                      ₹{(goal.target - goal.current).toLocaleString('en-IN')}
                    </p>
                    {monthsRemaining > 0 && (
                      <p className="text-xs text-gray-600 mt-1">
                        Save ₹{Math.ceil((goal.target - goal.current) / monthsRemaining).toLocaleString('en-IN')}/month to reach your goal
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tips Section */}
      <Card className="border-purple-200 bg-purple-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Tips for Achieving Your Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Set realistic and specific goals with clear deadlines</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Make regular contributions, even small amounts add up over time</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Review and adjust your goals quarterly based on your progress</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Celebrate milestones to stay motivated on your journey</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
