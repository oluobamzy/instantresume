import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Rate limiting - 3 requests per hour for free users
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 3600000, // 1 hour
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 3, // 3 requests per hour
  message: {
    error: 'Too many requests. Free users get 3 generations per hour. Upgrade for unlimited access.',
    resetTime: Date.now() + (parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 3600000)
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Simple in-memory storage for MVP (replace with database later)
const usageTracking = new Map();

// Helper function to create AI prompt
function createPrompt(inputText, tone, industry) {
  const toneInstructions = {
    professional: "Use a professional, corporate tone with industry-standard language.",
    friendly: "Use a warm, approachable tone while maintaining professionalism.",
    punchy: "Use dynamic, confident language with strong action verbs and impact statements."
  };

  const industryContext = industry && industry !== 'other' 
    ? `Focus on ${industry} industry terminology and relevant skills.` 
    : '';

  return `You are an expert career coach and LinkedIn content writer. Based on the input below, generate:

1. A compelling LinkedIn summary (150-200 words, first person, ${tone} tone)
2. 4-5 resume bullet points (past-tense, strong action verbs, quantifiable results where possible)

${toneInstructions[tone] || toneInstructions.professional}
${industryContext}

Format your response as JSON with this exact structure:
{
  "linkedinBio": "Your LinkedIn summary here...",
  "resumeBullets": [
    "• First bullet point...",
    "• Second bullet point...",
    "• Third bullet point...",
    "• Fourth bullet point...",
    "• Fifth bullet point..."
  ]
}

Input text:
${inputText}`;
}

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/generate', limiter, async (req, res) => {
  try {
    const { inputText, tone, industry } = req.body;

    // Validation
    if (!inputText || inputText.trim().length < 50) {
      return res.status(400).json({
        error: 'Please provide at least 50 characters of resume/experience text.'
      });
    }

    if (!['professional', 'friendly', 'punchy'].includes(tone)) {
      return res.status(400).json({
        error: 'Invalid tone. Must be: professional, friendly, or punchy.'
      });
    }

    // Create prompt
    const prompt = createPrompt(inputText.trim(), tone, industry);

    // Call Anthropic API
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      temperature: 0.7,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    // Parse AI response
    let aiResponse;
    try {
      const responseText = message.content[0].text;
      
      // Try to extract JSON from the response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        aiResponse = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      return res.status(500).json({
        error: 'Failed to parse AI response. Please try again.',
        details: process.env.NODE_ENV === 'development' ? parseError.message : undefined
      });
    }

    // Validate response structure
    if (!aiResponse.linkedinBio || !aiResponse.resumeBullets || !Array.isArray(aiResponse.resumeBullets)) {
      return res.status(500).json({
        error: 'AI response format is invalid. Please try again.'
      });
    }

    // Track usage (simple IP-based tracking for MVP)
    const clientIP = req.ip || req.connection.remoteAddress;
    const currentUsage = usageTracking.get(clientIP) || { count: 0, resetTime: Date.now() + 3600000 };
    
    // Reset counter if time window passed
    if (Date.now() > currentUsage.resetTime) {
      currentUsage.count = 0;
      currentUsage.resetTime = Date.now() + 3600000;
    }
    
    currentUsage.count += 1;
    usageTracking.set(clientIP, currentUsage);

    // Return successful response
    res.json({
      success: true,
      data: {
        linkedinBio: aiResponse.linkedinBio,
        resumeBullets: aiResponse.resumeBullets,
        metadata: {
          tone,
          industry: industry || 'general',
          generatedAt: new Date().toISOString()
        }
      },
      usage: {
        remaining: Math.max(0, 3 - currentUsage.count),
        resetTime: currentUsage.resetTime
      }
    });

  } catch (error) {
    console.error('Generation error:', error);
    
    // Handle specific Anthropic API errors
    if (error.status === 429) {
      return res.status(429).json({
        error: 'AI service is temporarily busy. Please try again in a moment.'
      });
    }
    
    if (error.status === 401) {
      return res.status(500).json({
        error: 'AI service configuration error. Please contact support.'
      });
    }

    res.status(500).json({
      error: 'Failed to generate content. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Usage check endpoint
app.get('/usage', (req, res) => {
  const clientIP = req.ip || req.connection.remoteAddress;
  const currentUsage = usageTracking.get(clientIP) || { count: 0, resetTime: Date.now() + 3600000 };
  
  // Reset counter if time window passed
  if (Date.now() > currentUsage.resetTime) {
    currentUsage.count = 0;
    currentUsage.resetTime = Date.now() + 3600000;
    usageTracking.set(clientIP, currentUsage);
  }

  res.json({
    usage: {
      used: currentUsage.count,
      remaining: Math.max(0, 3 - currentUsage.count),
      resetTime: currentUsage.resetTime,
      isFreeTier: true
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔑 Anthropic API: ${process.env.ANTHROPIC_API_KEY ? 'Configured' : 'Missing'}`);
});

export default app;
