import { MessageSquare, Target, BarChart3, Briefcase, CheckCircle, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: MessageSquare,
    title: 'Three Question Types',
    description:
      'Practice Behavioral (STAR method), Open-Ended Case, and Situational Judgment questions — with Easy, Medium, and Hard difficulty levels.',
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
  },
  {
    icon: Target,
    title: 'STAR Framework Analysis',
    description:
      'Behavioral answers are evaluated across all four STAR components — Situation, Task, Action, and Result — each with individual quality scores.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: BarChart3,
    title: 'Detailed AI Feedback',
    description:
      'Get an overall score, specific strengths, improvement areas with rewrite suggestions, and a model answer tailored to your profile.',
    color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  {
    icon: Briefcase,
    title: 'Job Description Mode',
    description:
      "Paste a job description or URL and the AI generates questions specifically tailored to that role's requirements and competencies.",
    color: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400',
  },
  {
    icon: CheckCircle,
    title: 'Two Answer Modes',
    description:
      'Write a free-form answer to practice articulating your thoughts, or choose from four multiple-choice options to learn from examples.',
    color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400',
  },
  {
    icon: Zap,
    title: 'Personalized Experience',
    description:
      'Set up a profile with your background, target role, and goals. Every question and feedback is tailored to your career journey.',
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400',
  },
];

export function FeaturesSection() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything you need to prepare
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete interview preparation toolkit driven by state-of-the-art AI.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <CardHeader className="pb-3">
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${feature.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-[15px] font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
