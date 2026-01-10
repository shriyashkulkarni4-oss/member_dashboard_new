import { useState } from "react";
import { Home, BookOpen, User, Target, TrendingUp, GraduationCap, Users, MessageSquare, Award, LogOut } from "lucide-react";
import { Dashboard } from "./components/pages/Dashboard";
import { MyLedger } from "./components/pages/MyLedger";
import { ProfilePage } from "./components/pages/ProfilePage";
import { SavingsGoals } from "./components/pages/SavingsGoals";
import { LoanManagement } from "./components/pages/LoanManagement";
import { FinancialLiteracy } from "./components/pages/FinancialLiteracy";
import { GroupDirectory } from "./components/pages/GroupDirectory";
import { Communication } from "./components/pages/Communication";
import { Achievements } from "./components/pages/Achievements";
import { LoginPage } from "./components/pages/LoginPage";
import { SignupPage } from "./components/pages/SignupPage";
import { AdminDashboard } from "./components/pages/AdminDashboard";
import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";

type Page = 
  | "dashboard" 
  | "ledger" 
  | "profile" 
  | "goals" 
  | "loans" 
  | "learning" 
  | "group" 
  | "messages"
  | "achievements";

type AuthState = {
  isAuthenticated: boolean;
  userType: "member" | "admin" | null;
  userId: string | null;
};

type AppView = "login" | "signup" | "member-dashboard" | "admin-dashboard";

export default function App() {
  const [appView, setAppView] = useState<AppView>("login");
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    userType: null,
    userId: null
  });
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const memberData = {
    name: "Sita Devi",
    groupName: "Pragati Mahila SHG",
    memberSince: "Jan 2023",
    memberId: "PM-2023-045",
    trustScore: {
      total: 92,
      financial: 38,
      timeliness: 37,
      attendance: 17,
      history: [
        { month: "May", score: 85 },
        { month: "Jun", score: 87 },
        { month: "Jul", score: 89 },
        { month: "Aug", score: 90 },
        { month: "Sep", score: 91 },
        { month: "Oct", score: 92 },
      ]
    },
    financials: {
      totalSavings: 45000,
      loanBalance: 12000,
      monthlyContribution: 500,
      totalContributed: 24000,
      interestEarned: 2100
    },
    transactions: [
      { id: "1", date: "28 Oct 2024", type: "Monthly Savings", amount: 500, status: "verified" as const, category: "Savings" },
      { id: "2", date: "28 Oct 2024", type: "Loan Repayment", amount: 1000, status: "verified" as const, category: "Loan" },
      { id: "3", date: "28 Oct 2024", type: "Meeting Attendance", amount: 0, status: "verified" as const, category: "Attendance" },
      { id: "4", date: "21 Oct 2024", type: "Monthly Savings", amount: 500, status: "verified" as const, category: "Savings" },
      { id: "5", date: "21 Oct 2024", type: "Loan Repayment", amount: 1000, status: "verified" as const, category: "Loan" },
      { id: "6", date: "14 Oct 2024", type: "Monthly Savings", amount: 500, status: "pending" as const, category: "Savings" },
      { id: "7", date: "14 Oct 2024", type: "Meeting Attendance", amount: 0, status: "verified" as const, category: "Attendance" },
      { id: "8", date: "7 Oct 2024", type: "Monthly Savings", amount: 500, status: "verified" as const, category: "Savings" },
      { id: "9", date: "7 Oct 2024", type: "Loan Repayment", amount: 1000, status: "verified" as const, category: "Loan" },
      { id: "10", date: "30 Sep 2024", type: "Monthly Savings", amount: 500, status: "verified" as const, category: "Savings" },
    ],
    reminders: {
      nextPaymentDate: "11 Nov 2024",
      nextPaymentAmount: 1500,
      nextMeetingDate: "11 Nov 2024, 2:00 PM",
      nextMeetingLocation: "Community Center, Main Hall"
    },
    goals: [
      { id: "1", name: "Emergency Fund", target: 50000, current: 45000, deadline: "Dec 2024" },
      { id: "2", name: "Business Expansion", target: 100000, current: 35000, deadline: "Jun 2025" },
      { id: "3", name: "Children's Education", target: 75000, current: 28000, deadline: "Mar 2025" }
    ],
    loans: [
      { id: "1", amount: 20000, disbursed: "15 Aug 2024", purpose: "Tailoring Equipment", emi: 1000, remaining: 12000, nextDue: "11 Nov 2024", status: "active" as const }
    ],
    achievements: [
      { id: "1", title: "Perfect Attendance", description: "Attended all meetings for 6 months", earned: true, date: "Oct 2024", icon: "👥" },
      { id: "2", title: "Timely Payer", description: "No late payments for 1 year", earned: true, date: "Sep 2024", icon: "⏰" },
      { id: "3", title: "Savings Champion", description: "Saved more than ₹40,000", earned: true, date: "Oct 2024", icon: "💰" },
      { id: "4", title: "Financial Guru", description: "Complete all financial literacy modules", earned: false, date: "", icon: "📚" },
      { id: "5", title: "Goal Achiever", description: "Reach 3 savings goals", earned: false, date: "", icon: "🎯" }
    ],
    groupStats: {
      totalMembers: 15,
      averageTrustScore: 87,
      totalGroupSavings: 675000,
      activeLoans: 8
    }
  };

  const navigationItems = [
    { id: "dashboard" as Page, label: "Dashboard", icon: Home },
    { id: "ledger" as Page, label: "My Ledger", icon: BookOpen },
    { id: "goals" as Page, label: "Savings Goals", icon: Target },
    { id: "loans" as Page, label: "Loans", icon: TrendingUp },
    { id: "learning" as Page, label: "Financial Literacy", icon: GraduationCap },
    { id: "group" as Page, label: "Group Directory", icon: Users },
    { id: "messages" as Page, label: "Messages", icon: MessageSquare },
    { id: "achievements" as Page, label: "Achievements", icon: Award },
    { id: "profile" as Page, label: "Profile", icon: User },
  ];

  // const handleLogin = (userType: "member" | "admin", userId: string) => {
  //   setAuth({
  //     isAuthenticated: true,
  //     userType,
  //     userId
  //   });
    
  //   if (userType === "member") {
  //     setAppView("member-dashboard");
  //     setCurrentPage("dashboard");
  //   } else {
  //     setAppView("admin-dashboard");
  //   }
  // };
  const handleLogin = (userType: "member" | "admin", userId: string) => {
  if (userType === "member") {
    setAuth({
      isAuthenticated: true,
      userType,
      userId
    });
    setAppView("member-dashboard");
    setCurrentPage("dashboard");
  }

  if (userType === "admin") {
    // 🔥 redirect to admin project (LOCAL)
    window.location.href = "http://localhost:3001";
  }
};


  const handleLogout = () => {
    setAuth({
      isAuthenticated: false,
      userType: null,
      userId: null
    });
    setAppView("login");
    setCurrentPage("dashboard");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard memberData={memberData} />;
      case "ledger":
        return <MyLedger transactions={memberData.transactions} financials={memberData.financials} />;
      case "profile":
        return <ProfilePage memberData={memberData} />;
      case "goals":
        return <SavingsGoals goals={memberData.goals} totalSavings={memberData.financials.totalSavings} />;
      case "loans":
        return <LoanManagement loans={memberData.loans} trustScore={memberData.trustScore.total} savings={memberData.financials.totalSavings} />;
      case "learning":
        return <FinancialLiteracy />;
      case "group":
        return <GroupDirectory groupStats={memberData.groupStats} groupName={memberData.groupName} />;
      case "messages":
        return <Communication groupName={memberData.groupName} />;
      case "achievements":
        return <Achievements achievements={memberData.achievements} trustScore={memberData.trustScore.total} />;
      default:
        return <Dashboard memberData={memberData} />;
    }
  };

  // Render login page
  if (appView === "login") {
    return (
      <>
        <LoginPage 
          onLogin={handleLogin}
          onNavigateToSignup={() => setAppView("signup")}
        />
        <Toaster />
      </>
    );
  }

  // Render signup page
  if (appView === "signup") {
    return (
      <>
        <SignupPage 
          onNavigateToLogin={() => setAppView("login")}
        />
        <Toaster />
      </>
    );
  }

  // Render admin dashboard
  // if (appView === "admin-dashboard" && auth.userType === "admin") {
  //   return (
  //     <div className="min-h-screen bg-gray-50 flex">
  //       {/* Admin Sidebar */}
  //       <aside className="bg-white border-r border-gray-200 w-64 flex-shrink-0">
  //         <div className="p-6">
  //           <h1 className="text-teal-600 text-2xl mb-8">SHG Admin</h1>
  //           <nav className="space-y-1">
  //             <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-teal-50 text-teal-700 transition-colors">
  //               <Home className="w-5 h-5 flex-shrink-0" />
  //               <span>Dashboard</span>
  //             </button>
  //           </nav>
            
  //           <div className="mt-8">
  //             <Button 
  //               variant="outline" 
  //               className="w-full gap-2"
  //               onClick={handleLogout}
  //             >
  //               <LogOut className="w-4 h-4" />
  //               Logout
  //             </Button>
  //           </div>
  //         </div>
  //       </aside>

  //       {/* Admin Main Content */}
  //       <main className="flex-1 overflow-auto">
  //         <header className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10">
  //           <div className="flex items-center justify-between">
  //             <div>
  //               <h1 className="text-gray-900 text-2xl">Administrator Portal</h1>
  //               <p className="text-gray-600">Manage SHG groups and members</p>
  //             </div>
  //             <div className="flex items-center gap-3">
  //               <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
  //                 <span className="text-purple-700">AD</span>
  //               </div>
  //             </div>
  //           </div>
  //         </header>

  //         <div className="p-8">
  //           <AdminDashboard />
  //         </div>
  //       </main>

  //       <Toaster />
  //     </div>
  //   );
  // }

  // Render member dashboard
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar Navigation */}
      <aside 
        className={`bg-white border-r border-gray-200 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } flex-shrink-0`}
      >
        <div className="p-6">
          <h1 className={`text-teal-600 text-2xl mb-8 transition-all ${!sidebarOpen && 'text-center text-xl'}`}>
            {sidebarOpen ? "SHG Portal" : "SHG"}
          </h1>
          
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-teal-50 text-teal-700' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <div className="mt-8">
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
              <div>
                <h1 className="text-gray-900 text-2xl">Welcome Back, {memberData.name}</h1>
                <p className="text-gray-600">{memberData.groupName}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Trust Score</div>
                <div className="text-xl text-teal-600">{memberData.trustScore.total}</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                <span className="text-teal-700">SD</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {renderPage()}
        </div>
      </main>

      <Toaster />
    </div>
  );
}
