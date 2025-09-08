import { useState } from 'react'
import { PenTool, Sparkles, Edit3, Save, Share2, RotateCcw } from 'lucide-react'
import { Card, CardHeader, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { Textarea } from '../components/Input'
import { AIModal } from '../components/AIModal'
import { generateContentDraft, repurposeContent } from '../services/openai'

interface ContentDraft {
  id: string
  title: string
  content: string
  type: string
  status: 'draft' | 'ready' | 'scheduled'
  createdAt: string
}

export function Drafting() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDraft, setSelectedDraft] = useState<ContentDraft | null>(null)
  const [editingContent, setEditingContent] = useState('')
  const [isRepurposing, setIsRepurposing] = useState(false)
  const [drafts, setDrafts] = useState<ContentDraft[]>([
    {
      id: '1',
      title: 'Productivity Tips for Remote Workers',
      content: '🚀 Just discovered 5 game-changing productivity tips for remote work!\n\nHere\'s what transformed my daily routine:\n\n✅ Time-blocking with 90-minute focus sessions\n✅ Creating a dedicated workspace ritual\n✅ Using the 2-minute rule for quick tasks\n✅ Batch processing similar activities\n✅ Setting clear boundaries with family\n\nThe biggest surprise? The workspace ritual made the most difference. Just 5 minutes of setup completely changes my mindset.\n\nWhat\'s your best remote work hack? Drop it below! 👇',
      type: 'LinkedIn Post',
      status: 'ready',
      createdAt: '2 hours ago'
    },
    {
      id: '2',
      title: 'Content Marketing Strategy',
      content: 'Building a content marketing strategy that actually works isn\'t about posting more content...',
      type: 'Blog Post',
      status: 'draft',
      createdAt: '1 day ago'
    }
  ])

  const handleGenerate = async (input: string, contentType?: string): Promise<string[]> => {
    return await generateContentDraft(input, contentType || 'social')
  }

  const handleSelectDraft = (content: string) => {
    const newDraft: ContentDraft = {
      id: Date.now().toString(),
      title: content.split('\n')[0].slice(0, 50) + '...',
      content,
      type: 'Generated',
      status: 'draft',
      createdAt: 'Just now'
    }
    setDrafts(prev => [newDraft, ...prev])
  }

  const handleEditDraft = (draft: ContentDraft) => {
    setSelectedDraft(draft)
    setEditingContent(draft.content)
  }

  const handleSaveDraft = () => {
    if (!selectedDraft) return
    
    setDrafts(prev => prev.map(draft => 
      draft.id === selectedDraft.id 
        ? { ...draft, content: editingContent, status: 'ready' as const }
        : draft
    ))
    setSelectedDraft(null)
    setEditingContent('')
  }

  const handleRepurpose = async (draft: ContentDraft, targetFormat: string) => {
    setIsRepurposing(true)
    try {
      const repurposed = await repurposeContent(draft.content, targetFormat)
      
      repurposed.forEach((content, index) => {
        const newDraft: ContentDraft = {
          id: `${Date.now()}-${index}`,
          title: `${draft.title} (${targetFormat})`,
          content,
          type: targetFormat,
          status: 'draft',
          createdAt: 'Just now'
        }
        setDrafts(prev => [newDraft, ...prev])
      })
    } catch (error) {
      console.error('Repurposing failed:', error)
    } finally {
      setIsRepurposing(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'ready': return 'bg-green-100 text-green-800'
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="container-app py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
        <div>
          <h1 className="text-display text-text-primary mb-2">Content Drafting</h1>
          <p className="text-lg text-text-secondary">
            Create and refine your content with AI assistance
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          size="lg"
          className="mt-4 sm:mt-0"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          New Draft
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Drafts List */}
        <div className="lg:col-span-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-heading1 text-text-primary">Your Drafts</h2>
                <span className="text-sm text-text-secondary">{drafts.length} drafts</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {drafts.map((draft) => (
                  <div key={draft.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-medium text-text-primary mb-1">{draft.title}</h3>
                        <div className="flex items-center space-x-2 text-sm text-text-secondary">
                          <span>{draft.type}</span>
                          <span>•</span>
                          <span>{draft.createdAt}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(draft.status)}`}>
                            {draft.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                      {draft.content}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditDraft(draft)}
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      
                      <div className="relative group">
                        <Button variant="ghost" size="sm">
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Repurpose
                        </Button>
                        <div className="absolute top-full left-0 mt-1 bg-surface border rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                          {['Twitter Thread', 'LinkedIn Post', 'Email Newsletter', 'Instagram Post'].map((format) => (
                            <button
                              key={format}
                              className="block w-full text-left px-3 py-2 text-sm hover:bg-bg"
                              onClick={() => handleRepurpose(draft, format)}
                              disabled={isRepurposing}
                            >
                              {format}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                {drafts.length === 0 && (
                  <div className="text-center py-12">
                    <PenTool className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-text-primary mb-2">No drafts yet</h3>
                    <p className="text-text-secondary mb-4">
                      Create your first content draft with AI assistance
                    </p>
                    <Button onClick={() => setIsModalOpen(true)}>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Get Started
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Editor Panel */}
        <div>
          {selectedDraft ? (
            <Card variant="elevated" className="sticky top-24">
              <CardHeader>
                <h3 className="text-heading1 text-text-primary">Edit Draft</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">
                      Content
                    </label>
                    <Textarea
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      rows={12}
                      className="resize-none"
                    />
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button onClick={handleSaveDraft} size="sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedDraft(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card variant="elevated">
              <CardContent className="text-center py-8">
                <Edit3 className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">Select a draft to edit</h3>
                <p className="text-text-secondary text-sm">
                  Choose a draft from the list to start editing
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* AI Modal */}
      <AIModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        variant="drafting"
        onGenerate={handleGenerate}
        onSelect={handleSelectDraft}
      />
    </div>
  )
}
