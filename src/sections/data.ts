import { Eye, Leaf, Shield, Compass, HandHeart, UserCheck, Zap, ShieldCheck, Brain, Flower2 } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Eye,
    title: "Lectura Energética",
    description: "Comprensión profunda de tu estado energético actual y los mensajes de tu alma.",
  },
  {
    icon: Leaf,
    title: "Limpieza Energética",
    description: "Liberación de cargas, bloqueos y energías que no te pertenecen.",
  },
  {
    icon: Shield,
    title: "Protección Espiritual",
    description: "Fortalecimiento de tu campo energético y herramientas de autocuidado.",
  },
  {
    icon: Compass,
    title: "Alineación y Propósito",
    description: "Reconexión con tu esencia y dirección de vida con claridad.",
  },
];

export const benefitsLeft: Benefit[] = [
  { icon: HandHeart, title: "Sanación Profunda", description: "Liberamos bloqueos energéticos que impiden tu bienestar" },
  { icon: UserCheck, title: "Guía Personalizada", description: "Cada sesión se adapta a tus necesidades únicas" },
  { icon: Zap, title: "Energía Renovada", description: "Siente la transformación desde la primera sesión" },
];

export const benefitsRight: Benefit[] = [
  { icon: ShieldCheck, title: "Espacio Seguro", description: "Un ambiente de confianza y respeto absoluto" },
  { icon: Brain, title: "Claridad Mental", description: "Encuentra respuestas a tus preguntas más profundas" },
  { icon: Flower2, title: "Paz Interior", description: "Reconecta con tu esencia y propósito de vida" },
];

export const features = [
  "Guía Espiritual",
  "Espacio Seguro",
  "Sesiones Personalizadas",
  "Enfoque Holístico"
];


