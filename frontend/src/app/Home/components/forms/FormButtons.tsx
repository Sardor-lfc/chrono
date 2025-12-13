"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

// cancel and submit buttons at the bottom of forms
interface FormButtonsProps {
  onCancel: () => void;
  submitText: string;
  submitIcon: React.ElementType;
  isSubmitting?: boolean;
}

export const FormButtons = ({
  onCancel,
  submitText,
  submitIcon: Icon,
  isSubmitting = false
}: FormButtonsProps) => {
  const { themeColors } = useTheme();

  return (
    <div className="flex gap-3 pt-4">
      <Button
        variant="outline"
        type="button"
        onClick={onCancel}
        className="flex-1"
        style={{
          borderColor: themeColors.secondary + '60',
          color: themeColors.secondary
        }}
      >
        Cancel
      </Button>
      <Button
        type="submit"
        className="flex-1"
        disabled={isSubmitting}
        style={{
          backgroundColor: themeColors.primary,
          color: '#FFFFFF'
        }}
      >
        <Icon className="h-4 w-4 mr-2" />
        {submitText}
      </Button>
    </div>
  );
};
