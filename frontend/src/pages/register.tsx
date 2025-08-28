'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import Link from "next/link";
import {
  Eye,
  EyeOff,
  User,
  Timer,
  Briefcase,
  Clock
} from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    photoId: "",
    jobTitle: "",
    joinedDate: "",
    company: "",
    phoneNumber: "",
    timezone: "America/New_York",
    bio: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        photoId: formData.photoId,
        jobTitle: formData.jobTitle,
        joinedDate: formData.joinedDate ? new Date(formData.joinedDate).toISOString().split('T')[0] : null,
        company: formData.company,
        phoneNumber: formData.phoneNumber,
        timezone: formData.timezone,
        bio: formData.bio
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.text();
      
      if (response.ok) {
        setMessage("Registration successful! You can now login.");
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          photoId: "",
          jobTitle: "",
          joinedDate: "",
          company: "",
          phoneNumber: "",
          timezone: "America/New_York",
          bio: ""
        });
        setCurrentStep(1);
      } else {
        setMessage(result || "Registration failed");
      }
    } catch (error) {
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 2) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const timezones = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "Europe/London", label: "Greenwich Mean Time (GMT)" },
    { value: "Europe/Paris", label: "Central European Time (CET)" },
    { value: "Asia/Tokyo", label: "Japan Standard Time (JST)" },
    { value: "Australia/Sydney", label: "Australian Eastern Time (AET)" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      {/* Simple Header */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="flex items-center space-x-2">
          <Clock className="h-6 w-6 text-gray-900" />
          <span className="text-lg font-semibold text-gray-900">Chrono</span>
        </Link>
      </div>

      <div className="w-full max-w-2xl space-y-8">
        {/* Minimal Header */}
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto">
            <Timer className="w-8 h-8 text-white" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">
              Create your account
            </h1>
            <p className="text-gray-600">
              Join Chrono to start tracking your time professionally
            </p>
          </div>

          {/* Simple Progress indicators */}
          <div className="flex items-center justify-center space-x-8">
            <div className={`flex items-center space-x-3 transition-all duration-300 ${currentStep >= 1 ? 'text-gray-900' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${currentStep >= 1 ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
                <User className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">Basic Info</div>
              </div>
            </div>

            <div className={`w-16 h-0.5 transition-all duration-300 ${currentStep >= 2 ? 'bg-gray-900' : 'bg-gray-300'}`}></div>

            <div className={`flex items-center space-x-3 transition-all duration-300 ${currentStep >= 2 ? 'text-gray-900' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${currentStep >= 2 ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">Profile Details</div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Register Card */}
        <Card className="bg-white border border-gray-200 shadow-lg">
          <CardContent className="p-8">
            <form onSubmit={handleRegister} className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      required
                    />
                  </div>

                  {/* Password Fields Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Password Field */}
                    <div className="space-y-2">
                      <label htmlFor="password" className="text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          placeholder="Create a strong password"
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

                    {/* Confirm Password Field */}
                    <div className="space-y-2">
                      <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          placeholder="Confirm your password"
                          className="h-12 px-4 pr-12 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={nextStep}
                    className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
                  >
                    Continue to Profile Details
                  </Button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Complete Your Profile</h3>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={prevStep}
                      className="text-gray-600 hover:text-gray-900 text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      ← Back to Basic Info
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Photo Upload */}
                    <div className="space-y-2 md:col-span-2">
                      <label htmlFor="photoId" className="text-sm font-medium text-gray-700">
                        Profile Photo
                      </label>
                      <div className="relative">
                        <Input
                          id="photoId"
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              handleInputChange('photoId', file.name);
                            }
                          }}
                          className="h-12 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Job Title */}
                    <div className="space-y-2">
                      <label htmlFor="jobTitle" className="text-sm font-medium text-gray-700">
                        Job Title
                      </label>
                      <Input
                        id="jobTitle"
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                        placeholder="e.g. Software Engineer"
                        className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-gray-700">
                        Company
                      </label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="e.g. Tech Corp Inc."
                        className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700">
                        Phone Number
                      </label>
                      <Input
                        id="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      />
                    </div>

                    {/* Joined Date */}
                    <div className="space-y-2">
                      <label htmlFor="joinedDate" className="text-sm font-medium text-gray-700">
                        Joined Date
                      </label>
                      <Input
                        id="joinedDate"
                        type="date"
                        value={formData.joinedDate}
                        onChange={(e) => handleInputChange('joinedDate', e.target.value)}
                        className="h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      />
                    </div>

                    {/* Timezone */}
                    <div className="space-y-2 md:col-span-2">
                      <label htmlFor="timezone" className="text-sm font-medium text-gray-700">
                        Timezone
                      </label>
                      <select
                        id="timezone"
                        value={formData.timezone}
                        onChange={(e) => handleInputChange('timezone', e.target.value)}
                        className="w-full h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors"
                      >
                        {timezones.map((tz) => (
                          <option key={tz.value} value={tz.value}>
                            {tz.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-2">
                    <label htmlFor="bio" className="text-sm font-medium text-gray-700">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Tell us about yourself..."
                      rows={4}
                      className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating your account...</span>
                      </div>
                    ) : (
                      <span>Complete Registration</span>
                    )}
                  </Button>
                </div>
              )}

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
                <span className="bg-white px-4 text-sm text-gray-500">or</span>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Already have an account?{' '}
                <Link href="/login" className="text-gray-900 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Simple Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            © 2024 Chrono
          </p>
        </div>
      </div>
    </div>
  );
} 