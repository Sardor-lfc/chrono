"use client";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

// header section for all forms
// shows icon, title, and close button
interface FormHeaderProps {
  icon: React.ElementType;
  title: string;
  onClose: () => void;
}

export const FormHeader = ({ icon: Icon, title, onClose }: FormHeaderProps) => {
  const { themeColors } = useTheme();

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div
          className="p-2 rounded-lg"
          style={{ backgroundColor: themeColors.primary + '20' }}
        >
          <Icon className="h-5 w-5" style={{ color: themeColors.primary }} />
        </div>
        <h2
          className="text-lg font-semibold"
          style={{ color: themeColors.primary }}
        >
          {title}
        </h2>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={onClose}
        style={{ color: themeColors.secondary }}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};
