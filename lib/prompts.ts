import type { GenerateQuestionRequest, AnalyzeAnswerRequest, GeneratedQuestion, SubmittedAnswer, UserProfile, QuestionType } from '@/types';

// ── Generate Question ─────────────────────────────────────────────────────────

export const GENERATE_QUESTION_SYSTEM_PROMPT = `You are an expert behavioral interview coach and question designer with 15 years of experience helping candidates prepare for roles at top-tier companies. You create precise, realistic, and challenging interview questions tailored to the candidate's background and target role.

Always respond with valid JSON only. No markdown code fences. No prose outside the JSON object. The response must be parseable by JSON.parse() with no pre-processing.`;

export function buildGenerateQuestionUserPrompt(req: GenerateQuestionRequest): string {
  const { userProfile, questionType, difficulty, jobDescription, previousQuestions } = req;

  const typeInstructions: Record<typeof questionType, string> = {
    behavioral: 'Use the STAR framework. Ask about a specific past experience. Start with "Tell me about a time when..."',
    'open-ended-case': 'Create a realistic business scenario requiring structured analysis. Start with "How would you approach..."',
    situational: 'Present a hypothetical scenario. Start with "What would you do if..."',
  };

  const difficultyDesc: Record<typeof difficulty, string> = {
    easy: 'Clear scenario, 1–2 competencies, explicit context. Suitable for entry-level candidates.',
    medium: 'Ambiguous elements, competing priorities, 3+ competencies, cross-functional challenges.',
    hard: 'High-stakes, ethical dimensions, incomplete information, leadership under pressure. Suitable for senior roles.',
  };

  const jdSection = jobDescription.trim()
    ? `\nJOB CONTEXT — tailor the question to this specific role:\n${jobDescription.slice(0, 2000)}`
    : '';

  const previousSection = previousQuestions.length > 0
    ? `\nPREVIOUSLY ASKED (do not repeat or closely paraphrase):\n${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`
    : '\nPREVIOUSLY ASKED: None yet.';

  return `Design one interview question for this candidate:

CANDIDATE PROFILE:
- Name: ${userProfile.name}
- Current Role: ${userProfile.currentRole}
- Industry: ${userProfile.industry}
- Years of Experience: ${userProfile.yearsOfExperience}
- Target Role: ${userProfile.targetRole}
- Target Company: ${userProfile.targetCompany || 'Not specified'}
- Key Skills: ${userProfile.keySkills.join(', ') || 'Not specified'}
- Career Goals: ${userProfile.careerGoals || 'Not specified'}

QUESTION PARAMETERS:
- Type: ${questionType}
  ${typeInstructions[questionType]}

- Difficulty: ${difficulty}
  ${difficultyDesc[difficulty]}
${jdSection}
${previousSection}

Return this exact JSON (no other text):
{
  "question": "<full interview question text>",
  "multipleChoiceOptions": [
    "<option A: strong answer using STAR/structured approach, 2–3 sentences, specific and quantified>",
    "<option B: decent answer, covers main points but missing concrete results or specifics>",
    "<option C: weak answer, vague, no quantification, uses passive language>",
    "<option D: poor answer, misses the point, defensive, off-topic, or demonstrates poor judgment>"
  ],
  "category": "<one of: Leadership | Teamwork | Conflict Resolution | Problem Solving | Communication | Adaptability | Time Management | Customer Focus | Technical Judgment | Strategic Thinking>",
  "tips": [
    "<what the interviewer is specifically probing for with this question>",
    "<common mistake candidates make when answering this type of question>",
    "<what differentiates a 9/10 answer from a 7/10 answer>"
  ]
}`;
}

// ── Analyze Answer ────────────────────────────────────────────────────────────

export const ANALYZE_ANSWER_SYSTEM_PROMPT = `You are a senior interview performance coach who gives honest, specific, and actionable feedback. You recognize strong STAR structure, concrete metrics, and authentic storytelling. You are direct but encouraging — your goal is measurable improvement.

Respond with a single valid JSON object. No markdown. No code fences. No prose outside the JSON.`;

export function buildProfileBlock(profile: UserProfile): string {
  return `CANDIDATE PROFILE:
- Current Role: ${profile.currentRole}, ${profile.yearsOfExperience} years experience in ${profile.industry}
- Target: ${profile.targetRole}${profile.targetCompany ? ` at ${profile.targetCompany}` : ''}
- Key Skills: ${profile.keySkills.join(', ') || 'Not specified'}
- Career Goals: ${profile.careerGoals || 'Not specified'}`;
}

export function buildQuestionAnswerBlock(
  question: GeneratedQuestion,
  answer: SubmittedAnswer,
  questionType: QuestionType
): string {
  const starSection = questionType === 'behavioral' ? `
EVALUATION FRAMEWORK — STAR:
Assess all four elements:
- Situation: Did they establish clear, specific context?
- Task: Did they define their specific role and responsibility?
- Action: Did they describe concrete steps THEY personally took (not "we")?
- Result: Did they quantify the outcome or articulate measurable impact?

` : '';

  const starOutput = questionType === 'behavioral' ? `"starAnalysis": {
    "situation": { "present": <bool>, "quality": <1-10>, "feedback": "<1 sentence>" },
    "task": { "present": <bool>, "quality": <1-10>, "feedback": "<1 sentence>" },
    "action": { "present": <bool>, "quality": <1-10>, "feedback": "<1 sentence>" },
    "result": { "present": <bool>, "quality": <1-10>, "feedback": "<1 sentence>" }
  }` : `"starAnalysis": null`;

  return `INTERVIEW QUESTION:
Type: ${questionType}
Difficulty: ${question.difficulty}
Category: ${question.category}
Question: "${question.text}"

CANDIDATE'S ANSWER:
Mode: ${answer.mode === 'multiple-choice' ? 'Selected multiple choice option' : 'Free-form text response'}
Answer: "${answer.text}"

${starSection}SCORING RUBRIC:
9–10: Exceptional — memorable, specific, quantified, demonstrates growth or leadership
7–8:  Strong — clear structure, specific examples, minor gaps only
5–6:  Good — covers main points but lacks specificity or measurable results
3–4:  Needs Improvement — vague, generic, missing key elements, passive voice
1–2:  Poor — off-topic, defensive, no structure, demonstrates poor judgment

Return this exact JSON:
{
  "overallScore": <integer 1-10>,
  "scoreLabel": "<Exceptional|Strong|Good|Needs Improvement|Poor>",
  "strengths": [
    "<specific strength 1 referencing what they actually said>",
    "<specific strength 2>",
    "<specific strength 3 — include only if genuinely warranted>"
  ],
  "improvements": [
    "<specific improvement 1 with a concrete rewrite suggestion>",
    "<specific improvement 2>",
    "<specific improvement 3 — include only if genuinely warranted>"
  ],
  ${starOutput},
  "detailedFeedback": "<2–3 paragraph narrative coaching feedback written directly to the candidate as 'you', referencing specific phrases from their answer>",
  "sampleAnswer": "<a model answer for this exact question tailored to their profile and target role, 150–250 words${questionType === 'behavioral' ? ', using STAR structure' : ''}>"
}`;
}
