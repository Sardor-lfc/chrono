"use client";

import { useTheme } from "@/contexts/ThemeContext";

// shared input styles - keeps all forms looking the same
export const useFormStyles = () => {
  const { themeColors } = useTheme();

  return {
    input: {
      borderColor: themeColors.secondary + '60',
      color: themeColors.primary,
      backgroundColor: themeColors.background
    },
    label: {
      color: themeColors.secondary
    },
    hint: {
      color: themeColors.secondary + 'CC'
    }
  };
};

// date input field - for selecting which date an entry belongs to
interface DateInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export const DateInput = ({ label, value, onChange, required = true }: DateInputProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <input
        type="date"
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
};

// time input field (start time, end time)
interface TimeInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export const TimeInput = ({ label, value, onChange, required = true }: TimeInputProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <input
        type="time"
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
};

// text input field
interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}

export const TextInput = ({
  label,
  value,
  onChange,
  placeholder = "",
  required = false,
  type = "text"
}: TextInputProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <input
        type={type}
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
};

// number input field
interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: number;
  required?: boolean;
}

export const NumberInput = ({
  label,
  value,
  onChange,
  min = 0,
  step = 0.5,
  required = true
}: NumberInputProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <input
        type="number"
        min={min}
        step={step}
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        required={required}
      />
    </div>
  );
};

// textarea field
interface TextAreaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

export const TextArea = ({
  label,
  value,
  onChange,
  placeholder = "",
  rows = 2,
  required = true
}: TextAreaProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <textarea
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md resize-none text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
};

// select dropdown field
interface SelectInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  hint?: string;
}

export const SelectInput = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  disabled = false,
  required = false,
  hint
}: SelectInputProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <select
        className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        required={required}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {hint && (
        <div className="text-xs" style={styles.hint}>{hint}</div>
      )}
    </div>
  );
};

// select with custom text input below it
interface SelectWithCustomProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  customPlaceholder?: string;
  disabled?: boolean;
  loading?: boolean;
}

export const SelectWithCustomInput = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  customPlaceholder = "Or type custom value...",
  disabled = false,
  loading = false
}: SelectWithCustomProps) => {
  const styles = useFormStyles();

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={styles.label}>
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          className="w-full sm:flex-1 px-2.5 py-1.5 border rounded-md text-sm"
          style={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled || loading}
        >
          <option value="">{loading ? 'Loading...' : placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder={customPlaceholder}
          className="w-full sm:flex-1 px-2.5 py-1.5 border rounded-md text-sm"
          style={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};

// on/off switch for flags like billable
interface ToggleInputProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

export const ToggleInput = ({ label, hint, checked, onChange }: ToggleInputProps) => {
  const styles = useFormStyles();

  return (
    <label className="flex items-start gap-2.5 cursor-pointer py-1">
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 rounded"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="flex flex-col">
        <span className="text-xs font-medium" style={styles.label}>{label}</span>
        {hint && <span className="text-[11px]" style={styles.hint}>{hint}</span>}
      </span>
    </label>
  );
};
