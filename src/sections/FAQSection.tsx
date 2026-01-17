import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const { t } = useTranslation();
  const faqs = [
    {
      question: t('aboutPage.faq.questions.belief.question'),
      answer: t('aboutPage.faq.questions.belief.answer'),
    },
    {
      question: t('aboutPage.faq.questions.fortune.question'),
      answer: t('aboutPage.faq.questions.fortune.answer'),
    },
    {
      question: t('aboutPage.faq.questions.sessions.question'),
      answer: t('aboutPage.faq.questions.sessions.answer'),
    },
    {
      question: t('aboutPage.faq.questions.attacks.question'),
      answer: t('aboutPage.faq.questions.attacks.answer'),
    },
    {
      question: t('aboutPage.faq.questions.anxiety.question'),
      answer: t('aboutPage.faq.questions.anxiety.answer'),
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 md:py-24 bg-background scroll-mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <span className="text-celestial font-body text-xs md:text-sm uppercase tracking-widest">
              {t('aboutPage.faq.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('aboutPage.faq.title')} <span className="text-gradient-dual font-medium">{t('aboutPage.faq.titleHighlight')}</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card rounded-xl border border-border px-4 sm:px-6"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-left">
                  <span className="font-heading text-xl font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

