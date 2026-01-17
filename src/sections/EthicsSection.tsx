import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";

const EthicsSection = () => {
  const { t } = useTranslation();
  const ethicsPrinciples = (t('aboutPage.ethics.principles', { returnObjects: true }) as string[]);

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-celestial-light/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <span className="text-celestial-dark font-body text-xs md:text-sm uppercase tracking-widest">
              {t('aboutPage.ethics.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('aboutPage.ethics.title')} <span className="italic">{t('aboutPage.ethics.titleItalic')}</span> {t('aboutPage.ethics.titleSuffix')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {ethicsPrinciples.map((principle, index) => (
              <div
                key={principle}
                className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-background border border-border"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  index % 2 === 0 ? 'bg-celestial/20' : 'bg-gold/20'
                }`}>
                  <Sparkles className={`w-3 h-3 ${index % 2 === 0 ? 'text-celestial-dark' : 'text-gold-dark'}`} />
                </div>
                <span className="text-sm sm:text-base text-foreground">{principle}</span>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EthicsSection;

