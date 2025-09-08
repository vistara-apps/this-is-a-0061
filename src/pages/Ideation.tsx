import { useState } from 'react'
import { Lightbulb, Sparkles, Plus, BookOpen, Share2 } from 'lucide-react'
import { Card, CardHeader, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { AIModal } from '../components/AIModal'
import { generateContentIdeas } from '../services/openai'

interface ContentIdea {
  id: string
  title: string
  type: string
  createdAt: string
}

export function Ideation() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [savedIdeas, setSavedIdeas] = useState<ContentIdea[]>([
    {
      id: '1',
      title: '5 surprising benefits of remote work that nobody talks about',
      type: 'Blog Post',
      createdAt: '2 hours ago'
    },
    {
      id: '2',
      title: 'A beginner\'s complete guide to content marketing in 2024',
      type: 'LinkedIn Article',
      createdAt: '1 day ago'
    },
    {
      id: '3',
      title: 'The biggest social media mistakes (and how to avoid them)',
      type: 'Social Media',
      createdAt: '2 days ago'
    }
  ])

  const handleGenerate = async (input: string, contentType?: string): Promise<string[]> => {
    return await generateContentIdeas(input, contentType || 'social')
  }

  const handleSelectIdea = (idea: string) => {
    const newIdea: ContentIdea = {
      id: Date.now().toString(),
      title: idea,
      type: 'Generated',
      createdAt: 'Just now'
    }
    setSavedIdeas(prev => [newIdea, ...prev])
  }

  return (
    <div className="container-app py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
        <div>
          <h1 className="text-display text-text-primary mb-2">Content Ideation</h1>
          <p className="text-lg text-text-secondary">
            Generate fresh content ideas with AI assistance
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          size="lg"
          className="mt-4 sm:mt-0"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Generate Ideas
        </Button>
      </div>

      {/* Quick Start Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: BookOpen, label: 'Blog Posts', color: 'bg-blue-100 text-blue-600' },
          { icon: Share2, label: 'Social Media', color: 'bg-green-100 text-green-600' },
          { icon: Lightbulb, label: 'LinkedIn', color: 'bg-purple-100 text-purple-600' },
          { icon: Plus, label: 'Custom', color: 'bg-orange-100 text-orange-600' },
        ].map((category, index) => (
          <Card key={index} className="p-4 hover:shadow-card transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.color}`}>
                <category.icon className="w-5 h-5" />
              </div>
              <span className="font-medium text-text-primary">{category.label}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Ideas List */}
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-heading1 text-text-primary">Your Ideas</h2>
            <span className="text-sm text-text-secondary">{savedIdeas.length} ideas saved</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {savedIdeas.map((idea) => (
              <div key={idea.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-bg rounded-lg">
                <div className="flex-1 mb-3 sm:mb-0">
                  <h3 className="font-medium text-text-primary mb-1">{idea.title}</h3>
                  <p className="text-sm text-text-secondary">{idea.type} • {idea.createdAt}</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Draft
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {savedIdeas.length === 0 && (
            <div className="text-center py-12">
              <Lightbulb className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No ideas yet</h3>
              <p className="text-text-secondary mb-4">
                Generate your first content ideas with AI assistance
              </p>
              <Button onClick={() => setIsModalOpen(true)}>
                <Sparkles className="w-4 h-4 mr-2" />
                Get Started
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Modal */}
      <AIModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        variant="ideation"
        onGenerate={handleGenerate}
        onSelect={handleSelectIdea}
      />
    </div>
  )
}
