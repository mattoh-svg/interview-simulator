'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Save, Trash2, X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { getProfile, saveProfile, clearProfile, hasProfile } from '@/hooks/use-profile';
import { INDUSTRIES, MAX_SKILLS, MAX_CAREER_GOALS_LENGTH } from '@/lib/constants';
import type { UserProfile } from '@/types';

const EMPTY_PROFILE: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
  name: '',
  currentRole: '',
  industry: '',
  yearsOfExperience: 0,
  targetRole: '',
  targetCompany: '',
  keySkills: [],
  careerGoals: '',
};

export default function ProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_PROFILE);
  const [skillInput, setSkillInput] = useState('');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const existing = getProfile();
    if (existing) {
      const { createdAt: _c, updatedAt: _u, ...rest } = existing;
      setForm(rest);
    } else {
      setIsFirstTime(true);
    }
  }, []);

  function handleChange(field: keyof typeof EMPTY_PROFILE, value: string | number | null) {
    if (value === null) return;
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function addSkill() {
    const trimmed = skillInput.trim();
    if (!trimmed || form.keySkills.includes(trimmed) || form.keySkills.length >= MAX_SKILLS) return;
    setForm((prev) => ({ ...prev, keySkills: [...prev.keySkills, trimmed] }));
    setSkillInput('');
  }

  function removeSkill(skill: string) {
    setForm((prev) => ({ ...prev, keySkills: prev.keySkills.filter((s) => s !== skill) }));
  }

  function handleSkillKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    }
  }

  function handleSave() {
    if (!form.name.trim() || !form.currentRole.trim() || !form.industry || !form.targetRole.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSaving(true);
    try {
      const existing = getProfile();
      const now = new Date().toISOString();
      const profile: UserProfile = {
        ...form,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      saveProfile(profile);
      toast.success('Profile saved!');
      if (isFirstTime) {
        setTimeout(() => router.push('/setup'), 500);
      }
    } finally {
      setIsSaving(false);
    }
  }

  function handleClear() {
    if (!confirm('Clear your profile? This cannot be undone.')) return;
    clearProfile();
    setForm(EMPTY_PROFILE);
    setIsFirstTime(true);
    toast.success('Profile cleared');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          {isFirstTime ? 'Set Up Your Profile' : 'Edit Profile'}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFirstTime
            ? 'Tell us about yourself so we can personalize your interview practice.'
            : 'Update your background to keep your practice sessions relevant.'}
        </p>
      </div>

      <div className="space-y-6">
        {/* Personal Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Personal Information</CardTitle>
            <CardDescription>Your name and current professional background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Alex Johnson"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentRole">
                  Current Role / Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="currentRole"
                  placeholder="Product Manager"
                  value={form.currentRole}
                  onChange={(e) => handleChange('currentRole', e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="industry">
                  Industry <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.industry}
                  onValueChange={(v) => handleChange('industry', v)}
                >
                  <SelectTrigger id="industry">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map((ind) => (
                      <SelectItem key={ind} value={ind}>
                        {ind}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                <Input
                  id="yearsOfExperience"
                  type="number"
                  min={0}
                  max={50}
                  placeholder="5"
                  value={form.yearsOfExperience || ''}
                  onChange={(e) =>
                    handleChange('yearsOfExperience', parseInt(e.target.value, 10) || 0)
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Target Role */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Career Goals</CardTitle>
            <CardDescription>Where you want to go next — used to tailor questions and feedback</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="targetRole">
                  Target Role <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="targetRole"
                  placeholder="Senior Product Manager"
                  value={form.targetRole}
                  onChange={(e) => handleChange('targetRole', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetCompany">Target Company</Label>
                <Input
                  id="targetCompany"
                  placeholder="Google, Meta, etc. (optional)"
                  value={form.targetCompany}
                  onChange={(e) => handleChange('targetCompany', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="careerGoals">Career Goals</Label>
              <Textarea
                id="careerGoals"
                placeholder="Describe your career aspirations, what you're working toward, or what you want to achieve in your next role..."
                rows={3}
                maxLength={MAX_CAREER_GOALS_LENGTH}
                value={form.careerGoals}
                onChange={(e) => handleChange('careerGoals', e.target.value)}
              />
              <p className="text-right text-xs text-muted-foreground">
                {form.careerGoals.length}/{MAX_CAREER_GOALS_LENGTH}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Key Skills</CardTitle>
            <CardDescription>
              Up to {MAX_SKILLS} skills. Press Enter or comma to add.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Input
                placeholder="e.g. Data Analysis, Stakeholder Management..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                disabled={form.keySkills.length >= MAX_SKILLS}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={addSkill}
                disabled={!skillInput.trim() || form.keySkills.length >= MAX_SKILLS}
                aria-label="Add skill"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {form.keySkills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {form.keySkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1 pr-1">
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="ml-0.5 rounded-sm opacity-70 hover:opacity-100"
                      aria-label={`Remove ${skill}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Separator />

        {/* Actions */}
        <div className="flex items-center justify-between">
          {hasProfile() ? (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-destructive hover:text-destructive"
              onClick={handleClear}
            >
              <Trash2 className="h-4 w-4" />
              Clear Profile
            </Button>
          ) : (
            <div />
          )}

          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            <Save className="h-4 w-4" />
            {isFirstTime ? 'Save & Continue' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}
