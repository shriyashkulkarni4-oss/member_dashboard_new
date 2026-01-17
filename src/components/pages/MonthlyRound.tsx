import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";

interface Round {
  id: string;
  roundName: string;
  amount: number;
}

export function MonthlyRound() {
  // 🔥 TEMP DUMMY DATA (later replace with Firebase)
  const rounds: Round[] = [
    { id: "1", roundName: "January", amount: 2000 },
    { id: "2", roundName: "February", amount: 2500 },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Monthly Round
        </h1>
        <p className="text-gray-600">
          View monthly savings rounds
        </p>
      </div>

      {rounds.length === 0 ? (
        <p className="text-gray-500">No rounds available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rounds.map((round) => (
            <Card
              key={round.id}
              className="border border-gray-200 shadow-sm"
            >
              <CardHeader>
                <CardTitle className="capitalize">
                  {round.roundName}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-lg font-semibold text-teal-600">
                ₹{round.amount.toLocaleString("en-IN")}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
