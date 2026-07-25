export interface AIAnalysisResult {
  summary: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  tag: string;
}

const POSITIVE_WORDS = new Set([
  'great', 'awesome', 'amazing', 'excellent', 'fantastic', 'good', 'love', 'happy', 'best', 
  'win', 'success', 'growth', 'innovative', 'perfect', 'excited', 'brilliant', 'cool',
  'improve', 'solution', 'efficient', 'boost', 'beautiful', 'bright', 'super', 'joy',
  'profit', 'opportunity', 'accomplish', 'valuable', 'inspired', 'hope', 'master'
]);

const NEGATIVE_WORDS = new Set([
  'bad', 'terrible', 'worst', 'issue', 'problem', 'bug', 'fail', 'error', 'slow', 
  'hard', 'difficult', 'delay', 'frustrating', 'pain', 'broken', 'risk', 'crisis', 
  'loss', 'cancel', 'concern', 'stress', 'blocker', 'threat', 'wrong', 'flaw'
]);

const TAG_RULES: Array<{ tag: string; keywords: string[] }> = [
  { tag: '#AI', keywords: ['ai', 'gpt', 'llm', 'model', 'prompt', 'machine learning', 'neural', 'robot', 'agent', 'nlp'] },
  { tag: '#Tech', keywords: ['code', 'developer', 'react', 'convex', 'api', 'server', 'database', 'bug', 'software', 'app', 'github', 'build'] },
  { tag: '#Design', keywords: ['ui', 'ux', 'css', 'design', 'layout', 'figma', 'glassmorphic', 'color', 'theme', 'font', 'animation', 'style'] },
  { tag: '#Productivity', keywords: ['todo', 'task', 'goal', 'habit', 'routine', 'plan', 'schedule', 'focus', 'time', 'organize', 'workflow'] },
  { tag: '#Strategy', keywords: ['launch', 'market', 'growth', 'revenue', 'roadmap', 'feature', 'startup', 'user', 'customer', 'kpi'] },
  { tag: '#Creative', keywords: ['idea', 'brainstorm', 'story', 'content', 'art', 'music', 'concept', 'vision', 'draft', 'writer'] },
  { tag: '#Personal', keywords: ['life', 'health', 'fitness', 'travel', 'book', 'note', 'thought', 'dream', 'mind', 'reflect'] }
];

export function generateAIAnalysis(title: string, content: string): AIAnalysisResult {
  const combinedText = `${title} ${content}`.trim();
  if (!combinedText) {
    return {
      summary: 'Empty note summary.',
      sentiment: 'Neutral',
      tag: '#General'
    };
  }

  // 1. Generate Summary (1-line distillation)
  let summary = '';
  const cleanContent = content.trim();
  if (!cleanContent) {
    summary = title.length > 60 ? `${title.slice(0, 57)}...` : title;
  } else {
    // Split into sentences
    const sentences = cleanContent.split(/(?<=[.!?])\s+/).filter(Boolean);
    const firstSentence = sentences[0] || cleanContent;
    
    if (title && !firstSentence.toLowerCase().includes(title.toLowerCase().slice(0, 10))) {
      summary = `${title}: ${firstSentence}`;
    } else {
      summary = firstSentence;
    }

    if (summary.length > 90) {
      summary = `${summary.slice(0, 87)}...`;
    }
  }

  // 2. Sentiment Analysis
  const words = combinedText.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/);
  let posCount = 0;
  let negCount = 0;

  for (const word of words) {
    if (POSITIVE_WORDS.has(word)) posCount++;
    if (NEGATIVE_WORDS.has(word)) negCount++;
  }

  let sentiment: 'Positive' | 'Neutral' | 'Negative' = 'Neutral';
  if (posCount > negCount) {
    sentiment = 'Positive';
  } else if (negCount > posCount) {
    sentiment = 'Negative';
  }

  // 3. Suggested Tag Recommendation
  const textLower = combinedText.toLowerCase();
  let selectedTag = '#General';

  for (const rule of TAG_RULES) {
    if (rule.keywords.some(kw => textLower.includes(kw))) {
      selectedTag = rule.tag;
      break;
    }
  }

  return {
    summary,
    sentiment,
    tag: selectedTag
  };
}
