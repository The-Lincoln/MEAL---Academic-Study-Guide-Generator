/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase limit to support large uploaded PDF/txt files transmitted as payload strings
app.use(express.json({ limit: '20mb' }));

// Lazy check/initialize of Google GenAI
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Please configure it in Secrets.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || 'DUMMY_KEY_FOR_BUILD',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 1. Generate study guide from custom text or document
app.post('/api/generate-guide', async (req, res) => {
  try {
    const { content, customTopic } = req.body;
    if (!content || typeof content !== 'string') {
       res.status(400).json({ error: 'Valid raw text content is required' });
       return;
    }

    const client = getGeminiClient();
    const focusContext = customTopic ? `Focus particularly on: ${customTopic}` : 'Focus on key terms, processes, definitions, and causal relationships.';

    const systemPrompt = `You are an elite academic MEAL (Monitoring, Evaluation, Accountability, and Learning) specialist and curriculum designer. 
Analyze the provided document text or lesson notes, extract core knowledge, and generate a highly organized study guide JSON response.
Do NOT use markdown outside the JSON structure. Returns must fit the JSON schema exactly.
${focusContext}

Ensure you generate:
1. A summary in rich formatted markdown (using titles, bullet points, and tables if useful).
2. 5 high-impact, critical key takeaways.
3. 5-7 customized double-sided flashcards testing core terms and details.
4. A customized, practical 5-tier Logical Framework (Logframe) / results chain containing Input, Activity, Output, Outcome, and Impact based on the text. Include realistic assumptions and indicators for each tier.
5. Standardized IST (Indicator Selection Tool) metrics and suggestions for digital tools like CommCare or Kobo Collect.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { text: `Analyze this content:\n\n${content.substring(0, 50000)}` }
      ],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['summary', 'keyTakeaways', 'flashcards', 'suggestedLogframe', 'istIndicators'],
          properties: {
            summary: {
              type: Type.STRING,
              description: 'Formatted markdown string presenting a comprehensive overview of the text, its context, and its core academic framework.'
            },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of exactly 5 precise lessons-learned or high-altitude highlights.'
            },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['question', 'answer'],
                properties: {
                  question: { type: Type.STRING, description: 'Question or key term to define' },
                  answer: { type: Type.STRING, description: 'The precise concept explanation or definition' }
                }
              }
            },
            suggestedLogframe: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['type', 'content', 'assumptions', 'indicators'],
                properties: {
                  type: { type: Type.STRING, description: 'Must be one of "Input", "Activity", "Output", "Outcome", "Impact"' },
                  content: { type: Type.STRING, description: 'Description of the tier item' },
                  assumptions: { type: Type.STRING, description: 'Realistic risk/precondition assumption' },
                  indicators: { type: Type.STRING, description: 'Indicator to verify this objective' }
                }
              },
              description: 'A complete causal logframe results chain.'
            },
            istIndicators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Standardized metrics (Indicator Selection Tool candidates) and digital tools recommendations.'
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');
    res.json(parsedData);
  } catch (error: any) {
    console.error('Error in /api/generate-guide:', error);
    res.status(500).json({ error: error.message || 'Failed to generate study guide.' });
  }
});

// 2. Generate customized quiz questions based on content
app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { content, category } = req.body;
    if (!content || typeof content !== 'string') {
       res.status(400).json({ error: 'Content text is required to generate a quiz' });
       return;
    }

    const client = getGeminiClient();
    const systemPrompt = `You are a professional educational assessor. Create a 5-question multiple choice quiz testing comprehension of the provided text.
Category context: ${category || 'General study'}.
Your output MUST be a valid JSON array complying with the requested responseSchema. 
Ensure options are highly plausible but only one option is strictly correct. Offer educational explanations for why the correct choice was correct.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { text: `Create an assessment from this content:\n\n${content.substring(0, 30000)}` }
      ],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ['question', 'options', 'correctAnswerIndex', 'explanation'],
            properties: {
              question: { type: Type.STRING, description: 'Comprehension-testing multiple choice question' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Four plausible answer options.'
              },
              correctAnswerIndex: { type: Type.INTEGER, description: '0-based index of the correct answer within the options list.' },
              explanation: { type: Type.STRING, description: 'Educational description of why this is correct, referencing guidelines.' }
            }
          }
        }
      }
    });

    const questions = JSON.parse(response.text || '[]');
    res.json({ questions });
  } catch (error: any) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: error.message || 'Failed to generate quiz.' });
  }
});

// 3. Evaluate custom humanitarian program outline against OECD/DAC evaluation criteria
app.post('/api/evaluate-program', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
       res.status(400).json({ error: 'Program title and description are required for OECD/DAC assessment.' });
       return;
    }

    const client = getGeminiClient();
    const systemInstruction = `You are an expert humanitarian evaluator. Evaluate the proposed project design against the five official OECD/DAC evaluation criteria: Relevance, Effectiveness, Efficiency, Impact, and Sustainability.
For each criterion, assign an evidence-graded score from 1 (poorly planned/designed) to 10 (exceptionally robust, adaptive, and evidence-based) and supply clear analytical justifications. 
Provide a cumulative high-level summary and state four tactical recommendations to make the program more client-responsive, cost-efficient, or resilient based on MEAL principles.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { text: `Evaluate this proposed project design:\nProject Title: ${title}\nDescription: ${description}` }
      ],
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['relevance', 'effectiveness', 'efficiency', 'impact', 'sustainability', 'summary', 'recommendations'],
          properties: {
            relevance: {
              type: Type.OBJECT,
              required: ['score', 'text'],
              properties: {
                score: { type: Type.INTEGER, description: 'Score from 1 to 10' },
                text: { type: Type.STRING, description: 'Assessment text evaluating alignment with client needs/priorities' }
              }
            },
            effectiveness: {
              type: Type.OBJECT,
              required: ['score', 'text'],
              properties: {
                score: { type: Type.INTEGER },
                text: { type: Type.STRING, description: 'Assessment text evaluating likelihood of achieving target outcomes' }
              }
            },
            efficiency: {
              type: Type.OBJECT,
              required: ['score', 'text'],
              properties: {
                score: { type: Type.INTEGER },
                text: { type: Type.STRING, description: 'Assessment text evaluating resource utilization, timeliness and cost-efficiency' }
              }
            },
            impact: {
              type: Type.OBJECT,
              required: ['score', 'text'],
              properties: {
                score: { type: Type.INTEGER },
                text: { type: Type.STRING, description: 'Assessment text evaluating higher-level long term structural shifts' }
              }
            },
            sustainability: {
              type: Type.OBJECT,
              required: ['score', 'text'],
              properties: {
                score: { type: Type.INTEGER },
                text: { type: Type.STRING, description: 'Assessment text evaluating financial, social, and structural continuation post-project' }
              }
            },
            summary: {
              type: Type.STRING,
              description: 'Cumulative evaluative verdict on the project design.'
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly four concrete actionable recommendations (e.g. adding CommCare tracking, setting suggestion channels, modifying inputs).'
            }
          }
        }
      }
    });

    const assessment = JSON.parse(response.text || '{}');
    res.json(assessment);
  } catch (error: any) {
    console.error('Error evaluating program:', error);
    res.status(500).json({ error: error.message || 'Failed to evaluate design.' });
  }
});

// -------------------------------------------------------------
// VITE INTEGRATION & STATIC ASSET PLAYBOOK
// -------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    // Use vite's connect instance as middleware
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MEAL & Academic Study Server running on host 0.0.0.0, port ${PORT}`);
  });
}

startServer();
