"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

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
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 pt-2 sm:pt-3">
      <Button
        variant="outline"
        type="button"
        onClick={onCancel}
        className="flex-1 h-9 sm:h-8 text-xs sm:text-sm"
        style={{
          borderColor: themeColors.secondary + '60',
          color: themeColors.secondary
        }}
      >
        {t.home.forms.common.cancel}
      </Button>
      <Button
        type="submit"
        className="flex-1 h-9 sm:h-8 text-xs sm:text-sm"
        disabled={isSubmitting}
        style={{
          backgroundColor: themeColors.primary,
          color: '#FFFFFF'
        }}
      >
        <Icon className="h-3.5 w-3.5 mr-1.5" />
        {submitText}
      </Button>
    </div>
  );
};
