import { useTranslation } from 'react-i18next';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { Language, languageFlags, languageNames } from '@/i18n/types';

interface LanguageSelectorProps {
  transparent?: boolean;
}

const LanguageSelector = ({ transparent = false }: LanguageSelectorProps) => {
  const { i18n } = useTranslation();
  
  const currentLanguage = i18n.language as Language;
  
  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value);
  };
  
  return (
    <Select value={currentLanguage} onValueChange={handleLanguageChange}>
      <SelectTrigger 
        className={`w-auto min-w-[50px] px-2 ${
          transparent 
            ? 'bg-transparent border-white/20 text-white hover:bg-white/10' 
            : 'bg-background'
        }`}
      >
        <span className="text-xl">{languageFlags[currentLanguage]}</span>
      </SelectTrigger>
      <SelectContent>
        {(Object.keys(languageFlags) as Language[]).map((lang) => (
          <SelectItem key={lang} value={lang}>
            <div className="flex items-center gap-2">
              <span className="text-xl">{languageFlags[lang]}</span>
              <span>{languageNames[lang]}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default LanguageSelector;

