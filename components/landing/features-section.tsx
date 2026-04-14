import { MessageSquare, Target, BarChart3, Briefcase, CheckCircle, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: MessageSquare,
    title: 'Three Question Types',
    description:
      'Practice Behavioral (STAR method), Open-Ended Case, and Situational Judgment questions — with Easy, Medium, and Hard difficulty levels.',
  },
  {
    icon: Target,
    title: 'STAR Framework Analysis',
    description:
      'Behavioral answers are evaluated across all four STAR components — Situation, Task, Action, and Result — with individual quality scores.',
  },
  {
    icon: BarChart3,
    title: 'Detailed AI Feedback',
    description:
      'Get an overall score, specific strengths, improvement areas with rewrite suggestions, and a model answer tailored to your profile.',
  },
  {
    icon: Briefcase,
    title: 'Job Description Mode',
    description:
      'Paste a job description or URL and the AI generates questions specifically tailored to that role\'s requirements and competencies.',
  },
  {
    icon: CheckCircle,
    title: 'Two Answer Modes',
    description:
      'Write a free-form answer to practice articulating your thoughts, or choose from four multiple-choice options to learn from examples.',
  },
  {
    icon: Zap,
    title: 'Personalized Experience',
    description:
      'Set up a profile with your background, target role, and goals. Every question and feedback is tailored specifically to your career journey.',
  },
];

export function FeaturesSection() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to prepare
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete interview preparation toolkit driven by state-of-the-art AI.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="border-border/60 bg-card/50">
                <CardHeader className="pb-3">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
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
