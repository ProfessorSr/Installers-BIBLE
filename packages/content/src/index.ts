export interface Guide {
  id: string;
  title: string;
  slug: string;
  category: "wiring" | "dsp" | "alarms" | "fabrication" | "business";
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
}

export const sampleGuides: Guide[] = [
  {
    id: "intro-dsp-tuning",
    title: "Intro to DSP Tuning",
    slug: "intro-dsp-tuning",
    category: "dsp",
    difficulty: "beginner",
    estimatedMinutes: 25
  }
];
