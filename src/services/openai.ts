import OpenAI from 'openai'

// Initialize OpenAI with OpenRouter for better model access
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateContentIdeas(topic: string, contentType: string): Promise<string[]> {
  try {
    const prompt = `Generate 5 creative and engaging content ideas for ${contentType} about "${topic}". 
    Each idea should be unique, actionable, and designed to capture audience attention. 
    Format each idea as a brief, compelling headline or concept.
    
    Content Type: ${contentType}
    Topic: ${topic}
    
    Please provide exactly 5 ideas, one per line.`

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a creative content strategist who generates engaging, original content ideas. Focus on providing practical, actionable ideas that content creators can immediately use.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.8,
    })

    const content = completion.choices[0]?.message?.content || ''
    return content.split('\n').filter(line => line.trim()).slice(0, 5)
  } catch (error) {
    console.error('OpenAI API error:', error)
    // Fallback content for demo purposes
    return [
      `5 surprising benefits of ${topic} that nobody talks about`,
      `A beginner's complete guide to ${topic} in 2024`,
      `The biggest ${topic} mistakes (and how to avoid them)`,
      `Behind the scenes: My ${topic} journey and lessons learned`,
      `${topic} myths debunked: What actually works`
    ]
  }
}

export async function generateContentDraft(brief: string, contentType: string): Promise<string[]> {
  try {
    const prompts = {
      social: `Write 3 engaging social media posts based on this brief: "${brief}". Each post should be platform-appropriate, include a hook, value, and call-to-action. Keep posts concise and engaging.`,
      blog: `Write 2 blog post introductions based on this brief: "${brief}". Each should be 150-200 words, include a compelling hook, outline the value proposition, and encourage readers to continue.`,
      email: `Write 2 email newsletter drafts based on this brief: "${brief}". Include subject line suggestions and body content that's conversational and valuable.`,
      linkedin: `Write 2 LinkedIn posts based on this brief: "${brief}". Focus on professional insights, industry perspective, and encourage meaningful discussion.`,
      twitter: `Write 2 Twitter thread starters based on this brief: "${brief}". Each should be a compelling opening tweet that sets up a valuable thread.`
    }

    const prompt = prompts[contentType as keyof typeof prompts] || prompts.social

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert content writer who creates engaging, high-quality content across different platforms. Focus on providing value, being authentic, and encouraging engagement.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 800,
      temperature: 0.7,
    })

    const content = completion.choices[0]?.message?.content || ''
    const drafts = content.split(/\n\n(?=\d+\.|\*)/g).filter(draft => draft.trim())
    
    return drafts.length > 0 ? drafts : [content]
  } catch (error) {
    console.error('OpenAI API error:', error)
    // Fallback content for demo purposes
    return [
      `🚀 Just discovered something amazing about ${brief}!\n\nHere's what changed my perspective: [Your insight here]\n\nWhat's your experience with this? Drop your thoughts below! 👇`,
      `Quick tip: ${brief}\n\n✅ This simple approach saved me hours\n✅ Results were better than expected\n✅ Anyone can implement this today\n\nTry it and let me know how it goes! 💪`
    ]
  }
}

export async function repurposeContent(originalContent: string, targetFormat: string): Promise<string[]> {
  try {
    const prompt = `Repurpose this content into ${targetFormat} format:\n\n"${originalContent}"\n\nCreate 3 different versions, each optimized for ${targetFormat}. Maintain the core message while adapting the style, length, and format appropriately.`

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a content repurposing expert who transforms content across different formats while maintaining core value and message. Adapt tone, length, and style for each platform.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 600,
      temperature: 0.6,
    })

    const content = completion.choices[0]?.message?.content || ''
    const versions = content.split(/\n\n(?=\d+\.|\*)/g).filter(version => version.trim())
    
    return versions.length > 0 ? versions : [content]
  } catch (error) {
    console.error('OpenAI API error:', error)
    return [
      `Repurposed for ${targetFormat}: ${originalContent.slice(0, 100)}...`,
      `Alternative ${targetFormat} version: ${originalContent.slice(0, 80)}...`,
    ]
  }
}