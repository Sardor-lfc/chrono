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
    <div className="flex items-center justify-between mb-2 sm:mb-3">
      <div className="flex items-center gap-2">
        <div
          className="p-1 sm:p-1.5 rounded-md"
          style={{ backgroundColor: themeColors.primary + '20' }}
        >
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: themeColors.primary }} />
        </div>
        <h2
          className="text-sm sm:text-base font-semibold"
          style={{ color: themeColors.primary }}
        >
          {title}
        </h2>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="h-7 w-7 p-0"
        onClick={onClose}
        style={{ color: themeColors.secondary }}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};
