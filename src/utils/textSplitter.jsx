export const splitText = (text, className = '') => {
  return text.split(' ').map((word, wordIndex) => (
    <span key={wordIndex} className="inline-block whitespace-nowrap overflow-hidden align-bottom">
      {word.split('').map((char, charIndex) => (
        <span 
          key={charIndex} 
          className={`inline-block translate-y-[100%] opacity-0 char-element ${className}`}
        >
          {char}
        </span>
      ))}
      <span className="inline-block">&nbsp;</span>
    </span>
  ));
};
