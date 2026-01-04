import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { GraduationCap, BookOpen, Video, FileText, CheckCircle2, Lock, PlayCircle, Award } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  completed: boolean;
  locked: boolean;
  progress: number;
  category: "basic" | "advanced" | "business";
}

export function FinancialLiteracy() {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [isModuleOpen, setIsModuleOpen] = useState(false);

  const modules: Module[] = [
    {
      id: "1",
      title: "Introduction to Savings",
      description: "Learn the fundamentals of saving money and building a financial cushion",
      duration: "30 mins",
      lessons: 5,
      completed: true,
      locked: false,
      progress: 100,
      category: "basic"
    },
    {
      id: "2",
      title: "Understanding Loans & Interest",
      description: "Master the basics of borrowing, interest rates, and EMI calculations",
      duration: "45 mins",
      lessons: 6,
      completed: true,
      locked: false,
      progress: 100,
      category: "basic"
    },
    {
      id: "3",
      title: "Budgeting & Expense Management",
      description: "Create and maintain a household budget effectively",
      duration: "40 mins",
      lessons: 5,
      completed: false,
      locked: false,
      progress: 60,
      category: "basic"
    },
    {
      id: "4",
      title: "Trust Score & Credit History",
      description: "Understand how trust scores work and how to improve yours",
      duration: "25 mins",
      lessons: 4,
      completed: false,
      locked: false,
      progress: 0,
      category: "basic"
    },
    {
      id: "5",
      title: "Starting a Small Business",
      description: "Learn the essentials of starting and managing a small business",
      duration: "60 mins",
      lessons: 8,
      completed: false,
      locked: false,
      progress: 0,
      category: "business"
    },
    {
      id: "6",
      title: "Business Financial Planning",
      description: "Create business plans, track expenses, and manage cash flow",
      duration: "55 mins",
      lessons: 7,
      completed: false,
      locked: true,
      progress: 0,
      category: "business"
    },
    {
      id: "7",
      title: "Investment Basics",
      description: "Introduction to safe investment options and wealth building",
      duration: "50 mins",
      lessons: 6,
      completed: false,
      locked: false,
      progress: 0,
      category: "advanced"
    },
    {
      id: "8",
      title: "Insurance & Risk Management",
      description: "Protect your family and assets with proper insurance",
      duration: "35 mins",
      lessons: 5,
      completed: false,
      locked: true,
      progress: 0,
      category: "advanced"
    }
  ];

  const completedModules = modules.filter(m => m.completed).length;
  const totalModules = modules.length;
  const overallProgress = (completedModules / totalModules) * 100;

  const handleModuleClick = (module: Module) => {
    if (!module.locked) {
      setSelectedModule(module);
      setIsModuleOpen(true);
    }
  };

  const renderModuleCard = (module: Module) => (
    <Card 
      key={module.id}
      className={`cursor-pointer transition-all hover:shadow-md ${
        module.locked ? 'opacity-60 cursor-not-allowed' : ''
      } ${module.completed ? 'border-green-300 bg-green-50/30' : ''}`}
      onClick={() => handleModuleClick(module)}
    >
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <CardTitle className="flex items-center gap-2">
              {module.completed && <CheckCircle2 className="w-5 h-5 text-green-600" />}
              {module.locked && <Lock className="w-5 h-5 text-gray-400" />}
              {module.title}
            </CardTitle>
            <CardDescription className="mt-2">{module.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Video className="w-4 h-4" />
            <span>{module.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{module.lessons} lessons</span>
          </div>
        </div>

        {!module.locked && module.progress > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Progress</span>
              <span className="text-gray-900">{module.progress}%</span>
            </div>
            <Progress value={module.progress} className="h-2" />
          </div>
        )}

        <div className="flex gap-2">
          {module.completed && (
            <Badge className="bg-green-100 text-green-800">Completed</Badge>
          )}
          {module.locked && (
            <Badge variant="secondary">Complete prerequisites</Badge>
          )}
          {!module.completed && !module.locked && module.progress > 0 && (
            <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
          )}
          {!module.completed && !module.locked && module.progress === 0 && (
            <Badge variant="outline">Not Started</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl text-gray-900 mb-2">Financial Literacy</h2>
        <p className="text-gray-600">Build your financial knowledge and skills</p>
      </div>

      {/* Progress Overview */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overall Progress</p>
                <p className="text-2xl text-gray-900">{overallProgress.toFixed(0)}%</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl text-gray-900">{completedModules}/{totalModules}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl text-gray-900">
                  {modules.filter(m => m.progress > 0 && m.progress < 100).length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Certificates</p>
                <p className="text-2xl text-gray-900">{completedModules}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Learning Journey</span>
              <span className="text-gray-900">{completedModules} of {totalModules} modules completed</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Module Categories */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Modules</TabsTrigger>
          <TabsTrigger value="basic">Basic Skills</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map(renderModuleCard)}
          </div>
        </TabsContent>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.filter(m => m.category === "basic").map(renderModuleCard)}
          </div>
        </TabsContent>

        <TabsContent value="business" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.filter(m => m.category === "business").map(renderModuleCard)}
          </div>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.filter(m => m.category === "advanced").map(renderModuleCard)}
          </div>
        </TabsContent>
      </Tabs>

      {/* Module Details Dialog */}
      <Dialog open={isModuleOpen} onOpenChange={setIsModuleOpen}>
        <DialogContent className="max-w-3xl">
          {selectedModule && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-2xl">
                  {selectedModule.completed && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                  {selectedModule.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <p className="text-gray-600">{selectedModule.description}</p>

                <div className="flex gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4" />
                    <span>{selectedModule.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{selectedModule.lessons} lessons</span>
                  </div>
                </div>

                {selectedModule.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Your Progress</span>
                      <span className="text-gray-900">{selectedModule.progress}%</span>
                    </div>
                    <Progress value={selectedModule.progress} className="h-3" />
                  </div>
                )}

                {/* Lesson List */}
                <div className="space-y-3">
                  <h4 className="text-gray-900">Course Content</h4>
                  <div className="space-y-2">
                    {Array.from({ length: selectedModule.lessons }).map((_, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                            {index < Math.floor((selectedModule.progress / 100) * selectedModule.lessons) ? (
                              <CheckCircle2 className="w-4 h-4 text-teal-600" />
                            ) : (
                              <PlayCircle className="w-4 h-4 text-gray-400" />
                            )}
                          </div>
                          <span className="text-gray-900">Lesson {index + 1}</span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {Math.floor(parseInt(selectedModule.duration) / selectedModule.lessons)} mins
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full gap-2">
                  <PlayCircle className="w-4 h-4" />
                  {selectedModule.progress === 0 ? 'Start Course' : 'Continue Learning'}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Why Learn Section */}
      <Card className="border-teal-200 bg-teal-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-600" />
            Why Financial Literacy Matters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Make informed decisions about savings, loans, and investments</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Improve your trust score by understanding financial principles</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Start and grow your own business with confidence</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Achieve financial independence and security for your family</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Become a resource for others in your community</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
