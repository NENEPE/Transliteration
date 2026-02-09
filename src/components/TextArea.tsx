import React from 'react';

interface Props {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
}

export const TextArea: React.FC<Props> = ({ 
  label, 
  value, 
  onChange, 
  readOnly = false, 
  placeholder 
}) => {
  return (
    <div className="text-area-container">
      <label className="text-label">{label}</label>
      <textarea
        className={`text-input ${readOnly ? 'read-only' : ''}`}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        readOnly={readOnly}
        placeholder={placeholder}
        rows={10}
      />
    </div>
  );
};