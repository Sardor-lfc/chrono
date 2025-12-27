"use client";

import { useTheme } from "@/contexts/ThemeContext";

// this wraps all our forms with a dark overlay
// clicking outside the form closes it
interface FormWrapperProps {
  children: React.ReactNode;
  onClose: () => void;
  maxWidth?: string;
}

export const FormWrapper = ({
  children,
  onClose,
  maxWidth = "max-w-md"
}: FormWrapperProps) => {
  const { themeColors } = useTheme();

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className={`rounded-lg shadow-xl w-full ${maxWidth} p-4 transform transition-all max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: themeColors.background }}
      >
        {children}
      </div>
    </div>
  );
};
