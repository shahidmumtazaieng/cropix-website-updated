import React from 'react';
import { Info } from 'lucide-react';
import { INDUSTRY_GLOSSARY_TERMS } from '../data/industryGlossaryData';

interface GlossaryInfoButtonProps {
  termId: string;
  onOpenGlossary: (termId: string) => void;
  className?: string;
  size?: 'xs' | 'sm';
}

export const GlossaryInfoButton: React.FC<GlossaryInfoButtonProps> = ({
  termId,
  onOpenGlossary,
  className = '',
  size = 'xs',
}) => {
  const item = INDUSTRY_GLOSSARY_TERMS.find((t) => t.id === termId);
  if (!item) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpenGlossary(termId);
      }}
      className={`inline-flex items-center justify-center rounded-full text-[#697586] hover:text-[#C5A04A] hover:bg-[#C5A04A]/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A04A]/50 cursor-pointer align-middle ${
        size === 'xs' ? 'w-4 h-4 p-0.5 ml-1' : 'w-5 h-5 p-1 ml-1.5'
      } ${className}`}
      title={`Industry Glossary: ${item.term} — ${item.shortDefinition}`}
      aria-label={`Learn more about ${item.term} in Industry Glossary`}
    >
      <Info className="w-full h-full" />
    </button>
  );
};
