import { useState, useMemo } from 'react';
import { map as map } from './map';

export const Translit = () => {
  const [inputText, setInputText] = useState<string>('');

  const transliteratedText = useMemo(() => {
    return inputText
      .split('')
      .map((char) => map[char] || char)
      .join('');
  }, [inputText]);

  const handleInputChange = (text: string) => {
    setInputText(text);
  };

  const clearText = () => {
    setInputText('');
  };

  return {
    inputText,
    output: transliteratedText,
    changeInput: handleInputChange,
    clearText,
  };
};