interface ButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

export function Button({ text, onClick, className = '', disabled = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={className}
      disabled={disabled}
      style={{
        padding: '8px 16px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        border: '1px solid #ccc',
        borderRadius: '4px',
        background: disabled ? '#eee' : '#fff',
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {text}
    </button>
  );
}