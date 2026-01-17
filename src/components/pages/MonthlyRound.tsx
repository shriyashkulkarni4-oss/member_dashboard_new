import { useEffect, useState } from "react";
import { collection, onSnapshot, setDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../AuthContext";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";

interface Round {
  id: string;
  roundName: string;
  amount: number;
}

export function MonthlyRound() {
  const { shgId, uid } = useAuth();
  const [rounds, setRounds] = useState<Round[]>([]);

  // 🔹 Fetch monthly rounds
  useEffect(() => {
    if (!shgId) return;

    const unsub = onSnapshot(
      collection(db, "ShgGroups", shgId, "monthlyRounds"),
      (snap) => {
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Round[];

        setRounds(data);
      }
    );

    return () => unsub();
  }, [shgId]);

  // 🔹 Pay contribution
  const payContribution = async (round: Round) => {
    if (!uid || !shgId) return;

    await setDoc(
      doc(
        db,
        "ShgGroups",
        shgId,
        "monthlyRounds",
        round.id,
        "contributions",
        uid
      ),
      {
        amountPaid: round.amount,
        paidAt: serverTimestamp(),
      }
    );
  };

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

              <CardContent className="space-y-4">
                <div className="text-lg font-semibold text-teal-600">
                  ₹{round.amount.toLocaleString("en-IN")}
                </div>

                <Button
                  className="w-full"
                  onClick={() => payContribution(round)}
                >
                  Pay ₹{round.amount}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
