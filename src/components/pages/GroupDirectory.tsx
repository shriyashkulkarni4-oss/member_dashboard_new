import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Users, Search, TrendingUp, Award, Phone, Mail } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Progress } from "../ui/progress";

interface Member {
  id: string;
  name: string;
  role: string;
  trustScore: number;
  joinedDate: string;
  totalSavings: number;
  activeLoan: boolean;
  phone: string;
  email: string;
}

interface GroupDirectoryProps {
  groupStats: any;
  groupName: string;
}

export function GroupDirectory({ groupStats, groupName }: GroupDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const members: Member[] = [
    { id: "1", name: "Sita Devi", role: "Member", trustScore: 92, joinedDate: "Jan 2023", totalSavings: 45000, activeLoan: true, phone: "+91 98765 43210", email: "sita@example.com" },
    { id: "2", name: "Lakshmi Reddy", role: "President", trustScore: 95, joinedDate: "Jan 2023", totalSavings: 52000, activeLoan: false, phone: "+91 98765 43211", email: "lakshmi@example.com" },
    { id: "3", name: "Radha Sharma", role: "Secretary", trustScore: 93, joinedDate: "Feb 2023", totalSavings: 48000, activeLoan: true, phone: "+91 98765 43212", email: "radha@example.com" },
    { id: "4", name: "Meena Patel", role: "Treasurer", trustScore: 94, joinedDate: "Jan 2023", totalSavings: 50000, activeLoan: false, phone: "+91 98765 43213", email: "meena@example.com" },
    { id: "5", name: "Anjali Kumar", role: "Member", trustScore: 88, joinedDate: "Mar 2023", totalSavings: 42000, activeLoan: true, phone: "+91 98765 43214", email: "anjali@example.com" },
    { id: "6", name: "Priya Singh", role: "Member", trustScore: 90, joinedDate: "Feb 2023", totalSavings: 46000, activeLoan: false, phone: "+91 98765 43215", email: "priya@example.com" },
    { id: "7", name: "Sunita Joshi", role: "Member", trustScore: 87, joinedDate: "Apr 2023", totalSavings: 40000, activeLoan: true, phone: "+91 98765 43216", email: "sunita@example.com" },
    { id: "8", name: "Kavita Desai", role: "Member", trustScore: 89, joinedDate: "Mar 2023", totalSavings: 44000, activeLoan: false, phone: "+91 98765 43217", email: "kavita@example.com" },
    { id: "9", name: "Neha Gupta", role: "Member", trustScore: 91, joinedDate: "Feb 2023", totalSavings: 47000, activeLoan: true, phone: "+91 98765 43218", email: "neha@example.com" },
    { id: "10", name: "Asha Verma", role: "Member", trustScore: 85, joinedDate: "May 2023", totalSavings: 38000, activeLoan: false, phone: "+91 98765 43219", email: "asha@example.com" },
    { id: "11", name: "Geeta Nair", role: "Member", trustScore: 86, joinedDate: "Apr 2023", totalSavings: 41000, activeLoan: true, phone: "+91 98765 43220", email: "geeta@example.com" },
    { id: "12", name: "Ritu Mehta", role: "Member", trustScore: 88, joinedDate: "Mar 2023", totalSavings: 43000, activeLoan: false, phone: "+91 98765 43221", email: "ritu@example.com" },
    { id: "13", name: "Pooja Agarwal", role: "Member", trustScore: 90, joinedDate: "Feb 2023", totalSavings: 46000, activeLoan: true, phone: "+91 98765 43222", email: "pooja@example.com" },
    { id: "14", name: "Deepa Iyer", role: "Member", trustScore: 84, joinedDate: "Jun 2023", totalSavings: 36000, activeLoan: false, phone: "+91 98765 43223", email: "deepa@example.com" },
    { id: "15", name: "Maya Kapoor", role: "Member", trustScore: 87, joinedDate: "Apr 2023", totalSavings: 42000, activeLoan: true, phone: "+91 98765 43224", email: "maya@example.com" },
  ];

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const topPerformers = [...members].sort((a, b) => b.trustScore - a.trustScore).slice(0, 3);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "president":
        return "bg-purple-100 text-purple-800";
      case "secretary":
        return "bg-blue-100 text-blue-800";
      case "treasurer":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl text-gray-900 mb-2">{groupName}</h2>
        <p className="text-gray-600">Meet your fellow group members</p>
      </div>

      {/* Group Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Members</p>
                <p className="text-2xl text-gray-900">{groupStats.totalMembers}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Trust Score</p>
                <p className="text-2xl text-gray-900">{groupStats.averageTrustScore}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Group Savings</p>
                <p className="text-2xl text-gray-900">₹{(groupStats.totalGroupSavings / 1000).toFixed(0)}K</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Loans</p>
                <p className="text-2xl text-gray-900">{groupStats.activeLoans}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performers */}
      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-600" />
            Top Performers This Month
          </CardTitle>
          <CardDescription>Members with the highest trust scores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topPerformers.map((member, index) => (
              <div key={member.id} className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-teal-100 text-teal-700">
                      {getInitials(member.name)}
                    </AvatarFallback>
                  </Avatar>
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-white text-xs">
                      🏆
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{member.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Progress value={member.trustScore} className="h-1.5 flex-1" />
                    <span className="text-sm text-gray-600">{member.trustScore}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Members Directory */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>Member Directory</CardTitle>
              <CardDescription>Connect with your group members</CardDescription>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredMembers.map((member) => (
              <div 
                key={member.id}
                className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors gap-4"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-teal-100 text-teal-700">
                      {getInitials(member.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-gray-900">{member.name}</p>
                      <Badge className={getRoleColor(member.role)}>{member.role}</Badge>
                    </div>
                    <p className="text-sm text-gray-500">Joined {member.joinedDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Trust Score</p>
                    <p className="text-lg text-teal-600">{member.trustScore}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Savings</p>
                    <p className="text-lg text-gray-900">₹{(member.totalSavings / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Loan</p>
                    <Badge variant={member.activeLoan ? "default" : "secondary"}>
                      {member.activeLoan ? "Active" : "None"}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Group Info */}
      <Card className="border-teal-200 bg-teal-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-600" />
            About Our Group
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Formation Date</p>
              <p className="text-gray-900">January 2023</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Meeting Schedule</p>
              <p className="text-gray-900">Every Sunday, 2:00 PM</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Meeting Location</p>
              <p className="text-gray-900">Community Center, Main Hall</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Group Registration</p>
              <p className="text-gray-900">MH/SHG/2023/0145</p>
            </div>
          </div>
          <div className="pt-3 border-t border-teal-200">
            <p className="text-sm text-gray-600 mb-2">Group Mission</p>
            <p className="text-gray-700">
              Empowering women through financial inclusion, mutual support, and collective growth. 
              We believe in uplifting each member to achieve financial independence and security.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
