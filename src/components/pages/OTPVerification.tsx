import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { toast } from "sonner";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";

<div id="recaptcha-container"></div>

declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier;
    confirmationResult: any;
  }
}

interface OTPVerificationProps {
  uid: string;
  phoneNumber: string;
  onVerified: () => void;
}

export function OTPVerification({
  uid,
  phoneNumber,
  onVerified,
}: OTPVerificationProps) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Setup reCAPTCHA once
  useEffect(() => {
  if (!(window as any).recaptchaVerifier) {
    (window as any).recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {
        size: "invisible",
        callback: () => {
          console.log("reCAPTCHA solved");
        },
      }
    );
  }
}, []);


  // 🔹 Send OTP
  const sendOtp = async () => {
  try {
    const appVerifier = (window as any).recaptchaVerifier;

    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber, // must be +91XXXXXXXXXX
      appVerifier
    );

    (window as any).confirmationResult = confirmationResult;
    toast.success("OTP sent successfully");

  } catch (error) {
    console.error(error);
    toast.error("Failed to send OTP");
  }
};


  // 🔹 Verify OTP
  const verifyOTP = async () => {
    if (otp.length !== 6) {
      toast.error("Enter valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      await window.confirmationResult.confirm(otp);

      // 🔥 Mark phone verified in Firestore
      await updateDoc(doc(db, "users", uid), {
        phoneVerified: true,
      });

      toast.success("Phone verified successfully!");
      onVerified();
    } catch (err) {
      console.error(err);
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div id="recaptcha-container"></div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verify Phone Number</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">
            OTP will be sent to <b>{phoneNumber}</b>
          </p>

          <Button onClick={sendOtp} disabled={loading} className="w-full">
            Send OTP
          </Button>

          <Input
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <Button
            onClick={verifyOTP}
            disabled={loading}
            className="w-full"
          >
            Verify OTP
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
