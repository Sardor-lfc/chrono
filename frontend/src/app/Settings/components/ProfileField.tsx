import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { LucideIcon } from 'lucide-react';
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface ProfileFieldProps {
  id: string;
  label: string;
  value: string;
  themeColors: ThemeColors;
  onChange?: (value: string) => void;
  icon?: LucideIcon;
  type?: string;
  placeholder?: string;
  readOnly?: boolean;
  className?: string;
}

// labeled text input used across the profile form, with an optional left icon
export function ProfileField({
  id,
  label,
  value,
  themeColors,
  onChange,
  icon: Icon,
  type = 'text',
  placeholder,
  readOnly,
  className
}: ProfileFieldProps) {
  const textColor = getTextColor(themeColors.background);
  const subtextColor = getSubtextColor(themeColors.background);
  const borderColor = getBorderColor(themeColors.accent, '40');

  const inputStyle = {
    backgroundColor: readOnly ? `${themeColors.background}66` : `${themeColors.background}99`,
    borderColor,
    color: readOnly ? subtextColor : textColor
  };

  return (
    <div className={`space-y-2 ${className ?? ''}`}>
      <Label htmlFor={id} style={{ color: textColor }}>{label}</Label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />}
        <Input
          id={id}
          type={type}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          readOnly={readOnly}
          placeholder={placeholder}
          className={Icon ? 'pl-10' : undefined}
          style={inputStyle}
        />
      </div>
    </div>
  );
}
