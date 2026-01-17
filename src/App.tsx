import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth as firebaseAuth, db } from "./components/firebase";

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
import { AuthContext, AuthData } from "./components/AuthContext";
import { Wallet } from "lucide-react";
import { MonthlyRound } from "./components/pages/MonthlyRound";

type Page = 
  | "dashboard" 
  | "ledger" 
  | "profile" 
  | "goals" 
  | "loans" 
  |"monthly-round"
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
  const [memberData, setMemberData] = useState<any>(null);
  const [loadingMember, setLoadingMember] = useState(true);

  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    userType: null,
    userId: null
  });
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [authData, setAuthData] = useState<AuthData | null>(null);
 useEffect(() => {
      const unsubscribe = onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user) {
      setAuth({
        isAuthenticated: false,
        userType: null,
        userId: null
      });
      setAppView("login");
      setMemberData(null);
      setLoadingMember(false);
      return;
    }

    try {
      // 1️⃣ Get user document
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      const uid = user.uid;
      const {role, shgId} = userSnap.data()!;
      if (!userSnap.exists()) return;

      const userData = userSnap.data();

      // 2️⃣ Get member record inside SHG
      const memberRef = doc(
        db,
        "ShgGroups",
        userData.shgId,
        "members",
        user.uid
      );
      const memberRef2 = doc(
        db,
        "ShgGroups",userData.shgId
      );
      const memberSnap2 = await getDoc(memberRef2);
      const memberSnap = await getDoc(memberRef);
      if (!memberSnap.exists()) return;

      const member = memberSnap.data();
      const member2 = memberSnap2.data();
      // 3️⃣ Format joined date
      const joinedDate = member.joinedAt?.toDate();
      const memberSince = joinedDate
        ? joinedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "—";

      // 4️⃣ SET REAL DASHBOARD DATA
      setMemberData({
        name: member.name,
        groupName: member2!.groupName,
        memberSince,
        memberId: user.uid.slice(0, 8),
        trustScore: {
          total: member.trustScore,
          financial: 38,
          timeliness: 37,
          attendance: 17,
        },
        financials: {
          totalSavings: 45000,
          loanBalance: 12000,
          monthlyContribution: 500,
          totalContributed: 24000,
          interestEarned: 2100,
        },
        transactions: [],
        reminders: {
        nextPaymentDate: "",
        nextPaymentAmount: 0,
        nextMeetingDate: "",
        nextMeetingLocation: ""
      },

        goals: [],
        loans: [],
        achievements: [],
        groupStats: {
          totalMembers: 0,
          averageTrustScore: 0,
          totalGroupSavings: 0,
          activeLoans: 0,
        },
      });

      setAuth({
        isAuthenticated: true,
        userType: "member",
        userId: user.uid
      });
      setAuthData({
        uid,
        role,
        shgId,
        name: member.name   // 🔥 ADD THIS
      });

      setAppView("member-dashboard");
      setCurrentPage("dashboard");

    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMember(false);
    }
  });

  return () => unsubscribe();
}, []);


  const navigationItems = [
    { id: "dashboard" as Page, label: "Dashboard", icon: Home },
    { id: "ledger" as Page, label: "My Ledger", icon: BookOpen },
    { id: "goals" as Page, label: "Savings Goals", icon: Target },
    { id: "loans" as Page, label: "Loans", icon: TrendingUp },
    { id: "monthly-round" as Page, label: "Monthly Round", icon: Wallet },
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
  const handleLogin = () => {
  // if (userType === "member") {
  //   setAuth({
  //     isAuthenticated: true,
  //     userType,
  //     userId
  //   });
  //   setAppView("member-dashboard");
  //   setCurrentPage("dashboard");
  // }

  // if (userType === "admin") {
  //   // 🔥 redirect to admin project (LOCAL)
  //   window.location.href = "http://localhost:3001";
  // }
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

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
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
  
        return <SavingsGoals totalSavings={memberData.financials.totalSavings ?? 0} userId={auth.userId!}/> ;

      case "loans":
        return <LoanManagement loans={memberData.loans} trustScore={memberData.trustScore.total} savings={memberData.financials.totalSavings} />;
      case "learning":
        return <FinancialLiteracy />;
      case "group":
        return <GroupDirectory
  groupStats={{ ...memberData.groupStats, shgId: authData?.shgId }}
  groupName={memberData.groupName}
/>
      case "messages":
        return <Communication groupName={memberData.groupName} />;
        case "monthly-round":
  return <MonthlyRound />;

      case "achievements":
        return <Achievements achievements={memberData.achievements} trustScore={memberData.trustScore.total} />;
      default:
        return <Dashboard memberData={memberData} />;
    }
  };

  // Render login page
  // if (appView === "login") {
  //   return (
  //     <>
  //       <LoginPage 
  //         onLogin={handleLogin}
  //         onNavigateToSignup={() => setAppView("signup")}
  //       />
  //       <Toaster />
  //     </>
  //   );
  // }

  // // Render signup page
  // if (appView === "signup") {
  //   return (
  //     <>
  //       <SignupPage 
  //         onNavigateToLogin={() => setAppView("login")}
  //       />
  //       <Toaster />
  //     </>
  //   );
  // }

  // 🔥 SINGLE SOURCE OF TRUTH FOR RENDERING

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

if (appView === "signup") {
  return (
    <>
      <SignupPage onNavigateToLogin={() => setAppView("login")} />
      <Toaster />
    </>
  );
}

if (loadingMember) {
  return <div className="p-8">Loading member dashboard...</div>;
}

if (loadingMember) {
  return <div className="p-8">Loading member dashboard...</div>;
}

if (!memberData) {
  return <div className="p-8">No member data found</div>;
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


//if (appView === "member-dashboard" && !memberData) {
 // return <div className="p-8">No member data found</div>;
//}





  // Render member dashboard
  return (
    <AuthContext.Provider value={authData}>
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
                <span className="text-teal-700">{getInitials(memberData.name)}</span>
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
    </AuthContext.Provider>
  );
}
