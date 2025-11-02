import {
  Clock,
  User,
  FileText,
  Coffee,
  Laptop,
  Car,
  Phone,
  Settings,
  BookOpen
} from 'lucide-react';
import { CommandExample } from '../types';

// API endpoints
export const API_BASE_URL = 'http://localhost:8000';
export const API_ENDPOINTS = {
  TRANSCRIBE: `${API_BASE_URL}/transcribe`,
  TRANSCRIPTIONS: `${API_BASE_URL}/transcriptions`,
  ANALYTICS: `${API_BASE_URL}/analytics`,
} as const;

// Time formatting
export const INITIAL_DURATION = '00:00';
export const TIMER_INTERVAL = 1000; // 1 second

// Command examples for the UI
export const COMMAND_EXAMPLES: CommandExample[] = [
  {
    icon: Clock,
    command: "Log 2 hours for frontend development",
    description: "Track development time",
    color: "bg-blue-50 text-blue-700 border-blue-200"
  },
  {
    icon: User,
    command: "Start timer for client meeting with John",
    description: "Begin meeting timer",
    color: "bg-green-50 text-green-700 border-green-200"
  },
  {
    icon: FileText,
    command: "Add 45 minutes to documentation task",
    description: "Add documentation time",
    color: "bg-purple-50 text-purple-700 border-purple-200"
  },
  {
    icon: Coffee,
    command: "Track break time for 15 minutes",
    description: "Log break duration",
    color: "bg-orange-50 text-orange-700 border-orange-200"
  },
  {
    icon: Laptop,
    command: "Log 3 hours for code review and testing",
    description: "Track review activities",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200"
  },
  {
    icon: Car,
    command: "Add travel time 30 minutes to project",
    description: "Log travel expenses",
    color: "bg-red-50 text-red-700 border-red-200"
  },
  {
    icon: Phone,
    command: "Start timer for phone call with support",
    description: "Track call duration",
    color: "bg-pink-50 text-pink-700 border-pink-200"
  },
  {
    icon: Settings,
    command: "Log 1.5 hours for system configuration",
    description: "Track setup time",
    color: "bg-gray-50 text-gray-700 border-gray-200"
  },
  {
    icon: BookOpen,
    command: "Add 1 hour for research and planning",
    description: "Log research activities",
    color: "bg-teal-50 text-teal-700 border-teal-200"
  },
  {
    icon: FileText,
    command: "Track 2.5 hours for report writing",
    description: "Log writing time",
    color: "bg-yellow-50 text-yellow-700 border-yellow-200"
  }
];
