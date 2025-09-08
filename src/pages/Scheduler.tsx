import { useState } from 'react'
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react'
import { Card, CardHeader, CardContent } from '../components/Card'
import { Button } from '../components/Button'

interface ScheduledPost {
  id: string
  title: string
  platform: string
  scheduledTime: string
  status: 'scheduled' | 'posted' | 'failed'
  content: string
}

export function Scheduler() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([
    {
      id: '1',
      title: 'Weekly Newsletter: Tech Trends',
      platform: 'Email',
      scheduledTime: '2024-01-15T09:00:00',
      status: 'scheduled',
      content: 'This week in tech: AI advances, new frameworks, and industry insights...'
    },
    {
      id: '2',
      title: 'Product Launch Announcement',
      platform: 'Twitter',
      scheduledTime: '2024-01-19T14:00:00',
      status: 'scheduled',
      content: '🚀 Exciting news! We\'re launching our new feature...'
    },
    {
      id: '3',
      title: 'Behind the Scenes: Office Tour',
      platform: 'Instagram',
      scheduledTime: '2024-01-22T10:00:00',
      status: 'scheduled',
      content: 'Take a peek behind the curtain at our creative workspace...'
    }
  ])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    
    return days
  }

  const getPostsForDate = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      .toISOString().split('T')[0]
    
    return scheduledPosts.filter(post => 
      post.scheduledTime.split('T')[0] === dateStr
    )
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const deletePost = (postId: string) => {
    setScheduledPosts(prev => prev.filter(post => post.id !== postId))
  }

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'twitter': return 'bg-blue-100 text-blue-800'
      case 'instagram': return 'bg-pink-100 text-pink-800'
      case 'linkedin': return 'bg-blue-100 text-blue-800'
      case 'email': return 'bg-green-100 text-green-800'
      case 'facebook': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-yellow-100 text-yellow-800'
      case 'posted': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="container-app py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
        <div>
          <h1 className="text-display text-text-primary mb-2">Content Scheduler</h1>
          <p className="text-lg text-text-secondary">
            Plan and schedule your content for optimal engagement
          </p>
        </div>
        <Button size="lg" className="mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Schedule Post
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-heading1 text-text-primary">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => navigateMonth('prev')}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => navigateMonth('next')}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {dayNames.map(day => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-text-secondary">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentDate).map((day, index) => {
                  if (day === null) {
                    return <div key={index} className="p-2 h-24" />
                  }
                  
                  const posts = getPostsForDate(day)
                  const isToday = new Date().toDateString() === 
                    new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()
                  
                  return (
                    <div 
                      key={day} 
                      className={`p-2 h-24 border border-gray-200 rounded-md ${
                        isToday ? 'bg-primary/5 border-primary/20' : 'hover:bg-bg'
                      } transition-colors`}
                    >
                      <div className={`text-sm font-medium mb-1 ${
                        isToday ? 'text-primary' : 'text-text-primary'
                      }`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {posts.slice(0, 2).map(post => (
                          <div 
                            key={post.id}
                            className={`text-xs px-2 py-1 rounded truncate ${getPlatformColor(post.platform)}`}
                          >
                            {post.title}
                          </div>
                        ))}
                        {posts.length > 2 && (
                          <div className="text-xs text-text-secondary">
                            +{posts.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Posts */}
        <div>
          <Card variant="elevated" className="sticky top-24">
            <CardHeader>
              <h3 className="text-heading1 text-text-primary">Upcoming Posts</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledPosts
                  .sort((a, b) => new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime())
                  .slice(0, 5)
                  .map((post) => (
                    <div key={post.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-text-primary text-sm line-clamp-2">
                          {post.title}
                        </h4>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-red-500 hover:text-red-700"
                          onClick={() => deletePost(post.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlatformColor(post.platform)}`}>
                          {post.platform}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                          {post.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-xs text-text-secondary">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Date(post.scheduledTime).toLocaleDateString()} at{' '}
                        {new Date(post.scheduledTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  ))}
                
                {scheduledPosts.length === 0 && (
                  <div className="text-center py-8">
                    <Calendar className="w-8 h-8 text-text-secondary mx-auto mb-3" />
                    <p className="text-sm text-text-secondary">No posts scheduled</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
