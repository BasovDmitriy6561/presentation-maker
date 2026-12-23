import styles from './TextInput.module.css';

interface TextInputProps {
  value: string;
  placeholder?: string;
  type?: 'text' | 'color' | 'number';
  onChange?: (value: string) => void;
  className?: string;
}

export function TextInput({ value, placeholder, type = 'text', onChange, className = '' }: TextInputProps) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      className={`${styles.input} ${className}`}
    />
  );
}