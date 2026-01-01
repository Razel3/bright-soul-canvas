import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "¿Necesito creer en algo específico?",
      answer: "No. Trabajo desde una espiritualidad universal que respeta todas las creencias y caminos. Lo único necesario es una mente abierta y la disposición a explorar tu mundo interior.",
    },
    {
      question: "¿Esto es adivinación o predicción del futuro?",
      answer: "No. No predecimos el futuro ni practicamos adivinación. Mi trabajo se centra en la comprensión del presente, la liberación de cargas y el fortalecimiento de tu camino. El futuro lo creas tú con tus decisiones.",
    },
    {
      question: "¿Cuántas sesiones necesito?",
      answer: "Depende de tu situación y objetivos. Algunas personas encuentran claridad en una sesión, mientras que otras prefieren un acompañamiento continuo. Nunca fomento la dependencia — mi objetivo es empoderarte.",
    },
    {
      question: "¿Qué pasa si siento ataques energéticos?",
      answer: "Primero evalúo tu situación para entender qué está sucediendo realmente. Trabajo en protección y fortalecimiento de tu campo energético, además de darte herramientas prácticas para mantener tu bienestar. Siempre desde la calma, nunca desde el miedo.",
    },
    {
      question: "¿Y si tengo ansiedad o síntomas fuertes?",
      answer: "Si experimentas síntomas emocionales o físicos intensos, te recomiendo consultar primero con un profesional de salud mental o médico. Mi trabajo puede complementar un tratamiento profesional, pero nunca sustituirlo.",
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 md:py-24 bg-background scroll-mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <span className="text-celestial font-body text-xs md:text-sm uppercase tracking-widest">
              Preguntas Frecuentes
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              Resuelve tus <span className="text-gradient-dual font-medium">dudas</span>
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

