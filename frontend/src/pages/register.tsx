'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Sparkles,
  Timer,
  CheckCircle,
  AlertCircle,
  Shield,
  Zap,
  Star,
  Crown,
  Upload,
  Briefcase,
  Building,
  Phone,
  Clock,
  Calendar,
  Globe,
  FileText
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 right-20 w-72 h-72 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-2xl space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Crown className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
              Join Chrono
            </h1>
            <p className="text-lg text-gray-600 font-medium">Start your professional journey today</p>
          </div>
          
          {/* Progress indicators */}
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center space-x-2 ${currentStep >= 1 ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="text-sm font-medium">Basic Info</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className={`flex items-center space-x-2 ${currentStep >= 2 ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="text-sm font-medium">Profile Details</span>
            </div>
          </div>
        </div>

        {/* Register Card */}
        <Card className="bg-white/70 backdrop-blur-xl border-0 shadow-2xl shadow-purple-500/10">
          <CardHeader className="space-y-1 pb-6 pt-8">
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Secure Registration</span>
              <Shield className="w-4 h-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8 pb-8">
            <form onSubmit={handleRegister} className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-5">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Information</h3>
                  
                  {/* Name Field */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                      <User className="w-4 h-4 text-green-600" />
                      <span>Full Name *</span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-blue-600" />
                      <span>Email Address *</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      required
                    />
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-purple-600" />
                      <span>Password *</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="Create a strong password"
                        className="h-14 pl-4 pr-12 text-base border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-red-600" />
                      <span>Confirm Password *</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        placeholder="Confirm your password"
                        className="h-14 pl-4 pr-12 text-base border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-4 focus:ring-red-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    onClick={nextStep}
                    className="w-full h-14 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-purple-700 hover:via-pink-700 hover:to-red-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-0"
                  >
                    <div className="flex items-center space-x-3">
                      <span>Continue to Profile Details</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </Button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Profile Details</h3>
                    <button
                      type="button"
                      onClick={prevStep}
                      className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                    >
                      ← Back to Basic Info
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Photo Upload */}
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="photoId" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Upload className="w-4 h-4 text-indigo-600" />
                        <span>Profile Photo</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="photoId"
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              // In a real app, you'd upload this to a cloud service and get back an ID
                              handleInputChange('photoId', file.name);
                            }
                          }}
                          className="h-14 text-base border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                        />
                      </div>
                    </div>

                    {/* Job Title */}
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Briefcase className="w-4 h-4 text-orange-600" />
                        <span>Job Title</span>
                      </Label>
                      <Input
                        id="jobTitle"
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                        placeholder="e.g. Software Engineer"
                        className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Building className="w-4 h-4 text-cyan-600" />
                        <span>Company</span>
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="e.g. Tech Corp Inc."
                        className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-teal-600" />
                        <span>Phone Number</span>
                      </Label>
                      <Input
                        id="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      />
                    </div>

                    {/* Joined Date */}
                    <div className="space-y-2">
                      <Label htmlFor="joinedDate" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>Joined Date</span>
                      </Label>
                      <Input
                        id="joinedDate"
                        type="date"
                        value={formData.joinedDate}
                        onChange={(e) => handleInputChange('joinedDate', e.target.value)}
                        className="h-14 pl-4 pr-4 text-base border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
                      />
                    </div>

                    {/* Timezone */}
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="timezone" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-violet-600" />
                        <span>Timezone</span>
                      </Label>
                      <select
                        id="timezone"
                        value={formData.timezone}
                        onChange={(e) => handleInputChange('timezone', e.target.value)}
                        className="w-full h-14 px-4 text-base border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300"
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
                    <Label htmlFor="bio" className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-rose-600" />
                      <span>Bio</span>
                    </Label>
                    <textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Tell us about yourself..."
                      rows={4}
                      className="w-full px-4 py-3 text-base border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:ring-4 focus:ring-rose-500/20 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-purple-700 hover:via-pink-700 hover:to-red-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-0"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating your account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-3">
                        <span>Create Account</span>
                        <Sparkles className="w-5 h-5" />
                      </div>
                    )}
                  </Button>
                </div>
              )}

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

            {/* Features */}
            <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-red-50 p-5 rounded-2xl border-2 border-purple-100">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span>Premium Features Included:</span>
              </h3>
              <ul className="space-y-2 text-xs text-gray-700">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="font-medium">Advanced time tracking & analytics</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="font-medium">Project management dashboard</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="font-medium">Team collaboration tools</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="font-medium">Secure cloud synchronization</span>
                </li>
              </ul>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t-2 border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm uppercase">
                <span className="bg-white px-4 text-gray-500 font-semibold">Already have an account?</span>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <Link href="/login">
                <Button 
                  variant="outline" 
                  className="w-full h-14 border-2 border-gray-200 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:border-gray-300 transition-all duration-300 text-base font-semibold rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <Timer className="w-5 h-5 text-blue-600" />
                    <span>Sign In Instead</span>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-500 font-medium">
            © 2024 Chrono • Professional Time Tracking
          </p>
          <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
            <span>Secure</span>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <span>Fast</span>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <span>Reliable</span>
          </div>
        </div>
      </div>
    </div>
  );
} 