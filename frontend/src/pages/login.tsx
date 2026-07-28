'use client'

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import { useRouter } from "next/router";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Timer,
  Clock
} from "lucide-react";
import {
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
  INFO_MESSAGES,
  LOADING_MESSAGES,
  BUTTON_TEXT,
  PAGE_TITLES,
  PAGE_SUBTITLES,
  PLACEHOLDERS,
  LINK_TEXT,
  BRANDING,
  REDIRECT_TIMING,
} from "@/lib/constants";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        callbackUrl: "/Home",
        redirect: false,
      });

      if (result?.ok) {
        setMessage(SUCCESS_MESSAGES.LOGIN_SUCCESS);
        setTimeout(() => {
          window.location.href = "/Home";
        }, REDIRECT_TIMING.AFTER_LOGIN);
      } else if (result?.error?.startsWith("2FA_REQUIRED:")) {
        const [, userEmail, preAuthToken] = result.error.split(":");
        // not in the URL so it stays out of history and referrers
        sessionStorage.setItem("preAuthToken", preAuthToken);
        setMessage(INFO_MESSAGES.TWO_FA_REQUIRED);
        setTimeout(() => {
          router.push(`/verify-2fa?email=${encodeURIComponent(userEmail)}`);
        }, REDIRECT_TIMING.AFTER_LOGIN);
      } else {
        setMessage(ERROR_MESSAGES.INVALID_CREDENTIALS);
      }
    } catch (error) {
      setMessage(ERROR_MESSAGES.NETWORK_ERROR);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16 sm:p-6">
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
        <Link href="/" className="flex items-center space-x-2">
          <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900" />
          <span className="text-base sm:text-lg font-semibold text-gray-900">{BRANDING.APP_NAME}</span>
        </Link>
      </div>

      <div className="w-full max-w-md space-y-6 sm:space-y-8">
        <div className="text-center space-y-4 sm:space-y-6">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto">
            <Timer className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {PAGE_TITLES.LOGIN}
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              {PAGE_SUBTITLES.LOGIN}
            </p>
          </div>
        </div>

        <Card className="bg-white border border-gray-200 shadow-lg">
          <CardContent className="p-5 sm:p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={PLACEHOLDERS.ENTER_EMAIL}
                  className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={PLACEHOLDERS.ENTER_PASSWORD}
                    className="h-12 px-4 pr-12 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm sm:text-base">{LOADING_MESSAGES.SIGNING_IN}</span>
                  </div>
                ) : (
                  <span>{BUTTON_TEXT.SIGN_IN}</span>
                )}
              </Button>

              {/* Message */}
              {message && (
                <div className={`p-4 rounded-lg text-sm ${
                  message.includes("successful")
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}>
                  {message}
                </div>
              )}
            </form>

            {/* Divider */}
            <div className="relative py-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-sm text-gray-500">{LINK_TEXT.OR}</span>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                {LINK_TEXT.DONT_HAVE_ACCOUNT}{' '}
                <Link href="/register" className="text-gray-900 font-medium hover:underline">
                  {BUTTON_TEXT.SIGN_UP}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Simple Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            © {BRANDING.COPYRIGHT}
          </p>
        </div>
      </div>
    </div>
  );
}

