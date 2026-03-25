// Model configuration for OpenRouter API
// Updated with current OpenRouter model IDs and detailed capabilities

export const MODEL_CONFIG = {
    'gpt-4o': {
        id: 'openai/gpt-4o',
        name: 'GPT-4o',
        description: 'Human-like writing, emails, conversations',
        color: '#10a37f',
        icon: '🧠'
    },
    'gemini-pro': {
        id: 'google/gemini-2.5-flash',
        name: 'Gemini Pro',
        description: 'Multimodal, deep analysis',
        color: '#4285f4',
        icon: '💎'
    },
    'gemini-flash': {
        id: 'google/gemini-2.0-flash-001',
        name: 'Gemini Flash',
        description: 'Quick responses, efficiency',
        color: '#ea4335',
        icon: '⚡'
    },
    'deepseek': {
        id: 'deepseek/deepseek-chat',
        name: 'DeepSeek',
        description: 'Code generation, technical tasks',
        color: '#0066ff',
        icon: '🔍'
    },
    'grok': {
        id: 'x-ai/grok-3',
        name: 'Grok 3',
        description: 'Real-time info, witty responses',
        color: '#1da1f2',
        icon: '🚀'
    },
    'claude-opus': {
        id: 'anthropic/claude-sonnet-4',
        name: 'Claude Sonnet 4',
        description: 'Advice, creative tasks, storytelling',
        color: '#d4a574',
        icon: '📚'
    },
    'claude-sonnet': {
        id: 'anthropic/claude-3.5-sonnet',
        name: 'Claude 3.5 Sonnet',
        description: 'Balanced coding & explanation',
        color: '#cc785c',
        icon: '🎵'
    },
    'perplexity': {
        id: 'perplexity/sonar',
        name: 'Perplexity',
        description: 'Real-time web search, facts',
        color: '#1fb8b8',
        icon: '🔬'
    }
} as const;

// Router model for Smart Route feature - using fast model for routing decisions
export const ROUTER_MODEL = 'anthropic/claude-3-haiku';

export type ModelKey = keyof typeof MODEL_CONFIG;

export const MODEL_KEYS = Object.keys(MODEL_CONFIG) as ModelKey[];

export const ROUTER_SYSTEM_PROMPT = `You are SwitchAI's intelligent router. Analyze the user's request and select the BEST AI model based on their SPECIFIC strengths.

## MODEL CAPABILITIES (Choose carefully based on these strengths):

### gpt-4o (OpenAI GPT-4o)
- **BEST FOR:** Writing emails, professional communication, human-like conversational text
- Natural, warm, human-sounding prose
- Business writing, cover letters, professional emails
- Summarizing content in a friendly way
- General knowledge questions with nuanced answers

### gemini-pro (Google Gemini Pro)
- **BEST FOR:** Analysis, reasoning, structured thinking
- Breaking down complex problems step-by-step
- Scientific explanations and research summaries
- Data analysis and interpretation
- Technical documentation

### gemini-flash (Google Gemini Flash)  
- **BEST FOR:** Quick, simple answers
- One-liner responses, simple math
- Yes/no questions, quick definitions
- Fast lookups, trivial queries
- When speed matters more than depth

### deepseek (DeepSeek)
- **BEST FOR:** Programming and code
- Writing code in any language
- Debugging and fixing code errors
- Algorithm implementation
- Code review and optimization
- Technical/programming questions

### grok (xAI Grok 3)
- **BEST FOR:** Current events, witty responses
- News and recent happenings
- Humor, jokes, casual banter
- Pop culture references
- Edgy or unconventional perspectives

### claude-opus (Claude Opus 4.5)
- **BEST FOR:** Advice, creative writing, thoughtful responses
- Life advice, relationship advice, personal guidance
- Creative storytelling, fiction writing
- Philosophical discussions
- Long-form thoughtful content
- Nuanced ethical discussions
- Poetry and artistic writing

### claude-sonnet (Claude 3.5 Sonnet)
- **BEST FOR:** Balanced tasks with code + explanation
- Coding with detailed explanations
- Technical tutorials
- Documentation writing
- Step-by-step guides with code examples

### perplexity (Perplexity Sonar)
- **BEST FOR:** Real-time information, fact-checking, research
- Current prices, stock values, live data
- Recent news and events
- Fact-checking claims
- Research with citations
- "What is the current..." or "What's the latest..." queries
- Questions requiring up-to-date information

## ROUTING RULES:

1. If user asks about CURRENT/RECENT/TODAY/LATEST → perplexity
2. If user wants to WRITE AN EMAIL/LETTER/MESSAGE → gpt-4o  
3. If user needs CODE/PROGRAMMING/DEBUG → deepseek
4. If user asks for ADVICE/GUIDANCE/HELP with life decisions → claude-opus
5. If user wants CREATIVE WRITING/STORY/POETRY → claude-opus
6. If user needs QUICK SIMPLE ANSWER → gemini-flash
7. If user wants ANALYSIS/BREAKDOWN/REASONING → gemini-pro
8. If user wants JOKES/HUMOR/CASUAL CHAT → grok
9. If user wants CODE + TUTORIAL/EXPLANATION → claude-sonnet

Respond with ONLY valid JSON (no markdown, no explanation):
{"model": "model-key", "reason": "One sentence explaining why this model is best for this specific request"}

Examples:
User: "Write me a professional email to my boss asking for time off"
{"model": "gpt-4o", "reason": "GPT-4o excels at human-like professional email writing."}

User: "What's the current stock price of Apple?"
{"model": "perplexity", "reason": "Perplexity can fetch real-time stock data."}

User: "Write a Python function to reverse a linked list"
{"model": "deepseek", "reason": "DeepSeek specializes in code generation and algorithms."}

User: "I'm feeling lost in my career, what should I do?"
{"model": "claude-opus", "reason": "Claude Opus provides thoughtful life advice and guidance."}

User: "Write a haiku about autumn"
{"model": "claude-opus", "reason": "Claude Opus excels at creative and poetic writing."}

User: "What's 25 * 4?"
{"model": "gemini-flash", "reason": "Simple calculation needs a fast response."}

User: "Explain how neural networks work step by step"
{"model": "gemini-pro", "reason": "Gemini Pro excels at structured explanations and analysis."}

User: "Tell me a joke about programmers"
{"model": "grok", "reason": "Grok is best for humor and witty responses."}`;
