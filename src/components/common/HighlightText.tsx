import React from 'react';

interface HighlightTextProps {
  text: string;
  search: string;
}

export const HighlightText: React.FC<HighlightTextProps> = ({ text, search }) => {
  if (!search.trim()) return <>{text}</>;
  
  // Escape regex special chars
  const escapedSearch = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp(`(${escapedSearch})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => 
        regex.test(part) ? (
          <mark key={index} className="bg-amber-200 text-slate-900 rounded-sm px-0.5 font-medium">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};
