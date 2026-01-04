import { TrustScoreGauge } from "../TrustScoreGauge";
import { FinancialBalanceCard } from "../FinancialBalanceCard";
import { TransactionFeed } from "../TransactionFeed";
import { RemindersCard } from "../RemindersCard";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { TrendingUp, Users, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DashboardProps {
  memberData: any;
}

export function Dashboard({ memberData }: DashboardProps) {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8">
      {/* Quick Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="text-2xl text-gray-900">{memberData.memberSince}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Monthly Contribution</p>
                <p className="text-2xl text-gray-900">₹{memberData.financials.monthlyContribution}</p>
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
                <p className="text-sm text-gray-600">Interest Earned</p>
                <p className="text-2xl text-gray-900">₹{memberData.financials.interestEarned}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Group Rank</p>
                <p className="text-2xl text-gray-900">3rd of {memberData.groupStats.totalMembers}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Section: Trust Score and Financial Balances */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trust Score - Takes 2 columns */}
        <div className="lg:col-span-2">
          <TrustScoreGauge
            score={memberData.trustScore.total}
            financialScore={memberData.trustScore.financial}
            timelinessScore={memberData.trustScore.timeliness}
            attendanceScore={memberData.trustScore.attendance}
          />
        </div>

        {/* Financial Balances - Takes 1 column */}
        <div>
          <FinancialBalanceCard
            totalSavings={memberData.financials.totalSavings}
            loanBalance={memberData.financials.loanBalance}
          />
        </div>
      </div>

      {/* Trust Score History Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Trust Score Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={memberData.trustScore.history}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#14b8a6" 
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bottom Section: Transaction Feed and Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction Feed - Takes 2 columns */}
        <div className="lg:col-span-2">
          <TransactionFeed transactions={memberData.transactions.slice(0, 10)} />
        </div>

        {/* Reminders - Takes 1 column */}
        <div>
          <RemindersCard
            nextPaymentDate={memberData.reminders.nextPaymentDate}
            nextPaymentAmount={memberData.reminders.nextPaymentAmount}
            nextMeetingDate={memberData.reminders.nextMeetingDate}
            nextMeetingLocation={memberData.reminders.nextMeetingLocation}
          />
        </div>
      </div>
    </div>
  );
}
