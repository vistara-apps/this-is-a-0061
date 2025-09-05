import React, { useState } from 'react'
import { X, Sparkles, Loader2 } from 'lucide-react'
import { Button } from './Button'
import { Input, Textarea } from './Input'
import { Card } from './Card'

interface AIModalProps {
  isOpen: boolean
  onClose: () => void
  variant: 'ideation' | 'drafting'
  onGenerate: (input: string, type?: string) => Promise<string[]>
  onSelect?: (content: string) => void
}

export function AIModal({ isOpen, onClose, variant, onGenerate, onSelect }: AIModalProps) {
  const [input, setInput] = useState('')
  const [contentType, setContentType] = useState('social')
  const [results, setResults] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  if (!isOpen) return null

  const handleGenerate = async () => {
    if (!input.trim()) return
    
    setIsLoading(true)
    try {
      const generated = await onGenerate(input, contentType)
      setResults(generated)
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelect = (content: string) => {
    onSelect?.(content)
    setInput('')
    setResults([])
    onClose()
  }

  const isIdeation = variant === 'ideation'

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card variant="elevated" className="w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-heading1">
              {isIdeation ? 'AI Content Ideation' : 'AI Content Drafting'}
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="space-y-4">
            {isIdeation ? (
              <Input
                label="Topic or Keywords"
                placeholder="e.g., sustainable fashion, productivity tips, social media marketing"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            ) : (
              <Textarea
                label="Content Brief"
                placeholder="Describe what you want to create..."
                rows={3}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            )}

            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Content Type
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="social">Social Media Post</option>
                <option value="blog">Blog Post</option>
                <option value="email">Email Newsletter</option>
                <option value="linkedin">LinkedIn Article</option>
                <option value="twitter">Twitter Thread</option>
              </select>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!input.trim() || isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate {isIdeation ? 'Ideas' : 'Draft'}
                </>
              )}
            </Button>
          </div>

          {results.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-text-primary">
                Generated {isIdeation ? 'Ideas' : 'Drafts'}
              </h3>
              <div className="space-y-3">
                {results.map((result, index) => (
                  <Card key={index} className="p-4">
                    <p className="text-body text-text-primary mb-3 whitespace-pre-wrap">
                      {result}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSelect(result)}
                    >
                      Use This {isIdeation ? 'Idea' : 'Draft'}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}