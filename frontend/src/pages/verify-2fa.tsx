'use client'

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { 
  Shield, 
  ArrowLeft, 
  Timer,
  CheckCircle,
  AlertCircle,
  Smartphone,
  RefreshCw
} from "lucide-react";

export default function Verify2FAPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Get email from query params or redirect to login
    const emailParam = router.query.email as string;
    if (emailParam) {
      setEmail(emailParam);
    } else {
      // If no email provided, redirect to login
      router.push("/login");
    }
  }, [router.query.email, router]);

  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify-2fa`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          code: code,
        }),
      });

      const data = await response.json();

      if (response.ok && data.accessToken) {
        // 2FA verification successful - sign in with NextAuth
        const result = await signIn("credentials", {
          email: email,
          password: "2fa-verified", // Special flag to indicate 2FA was already verified
          accessToken: data.accessToken,
          callbackUrl: "/Home",
          redirect: false,
        });

        if (result?.ok) {
          setMessage("2FA verification successful! Redirecting...");
          setTimeout(() => {
            window.location.href = "/Home";
          }, 1000);
        } else {
          setMessage("Session creation failed. Please try again.");
        }
      } else {
        setMessage(data.message || "Invalid 2FA code. Please try again.");
      }
    } catch (error) {
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove any non-digit characters and limit to 6 digits
    const cleanCode = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(cleanCode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Two-Factor Authentication
            </h1>
            <p className="text-lg text-gray-600 font-medium">Enter the code from your authenticator app</p>
          </div>
        </div>

        {/* 2FA Verification Card */}
        <Card className="bg-white/70 backdrop-blur-xl border-0 shadow-2xl shadow-blue-500/10">
          <CardHeader className="space-y-1 pb-6 pt-8">
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Secure Verification</span>
              <Smartphone className="w-4 h-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8 pb-8">
            <form onSubmit={handleVerify2FA} className="space-y-6">
              {/* Email Display */}
              <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Verifying for:</p>
                <p className="font-semibold text-blue-800">{email}</p>
              </div>

              {/* 2FA Code Field */}
              <div className="space-y-2">
                <Label htmlFor="code" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                  <Timer className="w-4 h-4 text-green-600" />
                  <span>Authentication Code</span>
                </Label>
                <div className="relative group">
                  <Input
                    id="code"
                    type="text"
                    value={code}
                    onChange={handleCodeChange}
                    placeholder="Enter 6-digit code"
                    className="h-16 text-center text-2xl font-mono tracking-widest border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                    maxLength={6}
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Open your authenticator app and enter the 6-digit code
                </p>
              </div>

              {/* Verify Button */}
              <Button 
                type="submit" 
                className="w-full h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-0"
                disabled={loading || code.length !== 6}
              >
                {loading ? (
                  <div className="flex items-center space-x-3">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Verifying...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5" />
                    <span>Verify & Continue</span>
                  </div>
                )}
              </Button>

              {/* Message */}
              {message && (
                <div className={`flex items-center space-x-3 p-4 rounded-xl text-sm font-medium ${
                  message.includes("successful") 
                    ? "bg-green-50 text-green-800 border-2 border-green-200" 
                    : "bg-red-50 text-red-800 border-2 border-red-200"
                }`}>
                  {message.includes("successful") ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span>{message}</span>
                </div>
              )}
            </form>

            {/* Back to Login Link */}
            <div className="text-center pt-4">
              <Link href="/login">
                <Button 
                  variant="outline" 
                  className="w-full h-12 border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 text-base font-medium rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Login</span>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-500 font-medium">
            © 2024 Chrono • Secure Authentication
          </p>
          <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
            <span>Protected</span>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <span>Encrypted</span>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <span>Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}