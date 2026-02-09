import { TextArea } from './TextArea';
import { Translit } from './funcs';

export default function Form() {
  const { inputText, output: outputText, changeInput: ChangeInput, clearText } = Translit();

  return (
    <div className="layout-container">
      <div className="controls">
        <button onClick={clearText} className="clear-btn" disabled={!inputText}>
          Clear Text
        </button>
      </div>
      
      <div className="editor-grid">
        <TextArea
          label="Input (Cyrillic)"
          value={inputText}
          onChange={ChangeInput}
          placeholder="Type something here..."
        />
        <TextArea
          label="Output (Latin)"
          value={outputText}
          readOnly={true}
          placeholder="Transliteration appears here..."
        />
      </div>
    </div>
  );
};