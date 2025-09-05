import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Lightbulb, 
  PenTool, 
  Calendar, 
  TrendingUp, 
  FileText, 
  Clock,
  Plus,
  Sparkles
} from 'lucide-react'
import { Card, CardHeader, CardContent } from '../components/Card'
import { Button } from '../components/Button'

export function Dashboard() {
  return (
    <div className="container-app py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-display text-text-primary mb-4">
          Welcome to ContentSpark
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl">
          Ignite your content creation with AI-powered ideation and distribution. 
          Create, schedule, and optimize your content for maximum engagement.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link to="/ideation">
          <Card variant="elevated" className="p-6 hover:shadow-modal transition-shadow cursor-pointer group">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-heading1 text-text-primary">Generate Ideas</h3>
            </div>
            <p className="text-text-secondary">
              Get AI-powered content ideas tailored to your topics and audience.
            </p>
          </Card>
        </Link>

        <Link to="/drafting">
          <Card variant="elevated" className="p-6 hover:shadow-modal transition-shadow cursor-pointer group">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <PenTool className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-heading1 text-text-primary">Draft Content</h3>
            </div>
            <p className="text-text-secondary">
              Create initial drafts with AI assistance and refine them to perfection.
            </p>
          </Card>
        </Link>

        <Link to="/scheduler">
          <Card variant="elevated" className="p-6 hover:shadow-modal transition-shadow cursor-pointer group">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-heading1 text-text-primary">Schedule Posts</h3>
            </div>
            <p className="text-text-secondary">
              Plan and schedule your content for optimal engagement times.
            </p>
          </Card>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Content Created</p>
              <p className="text-2xl font-bold text-text-primary">24</p>
            </div>
            <FileText className="w-8 h-8 text-primary" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Scheduled Posts</p>
              <p className="text-2xl font-bold text-text-primary">12</p>
            </div>
            <Clock className="w-8 h-8 text-accent" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Ideas Generated</p>
              <p className="text-2xl font-bold text-text-primary">156</p>
            </div>
            <Lightbulb className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Engagement</p>
              <p className="text-2xl font-bold text-text-primary">+23%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <h3 className="text-heading1 text-text-primary">Recent Content</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: '10 Productivity Tips for Remote Workers', type: 'Blog Post', time: '2 hours ago' },
                { title: 'Social Media Marketing Trends 2024', type: 'LinkedIn Article', time: '5 hours ago' },
                { title: 'Quick Morning Routine Ideas', type: 'Instagram Post', time: '1 day ago' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div>
                    <p className="font-medium text-text-primary">{item.title}</p>
                    <p className="text-sm text-text-secondary">{item.type} • {item.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              <Plus className="w-4 h-4 mr-2" />
              Create New Content
            </Button>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <h3 className="text-heading1 text-text-primary">Upcoming Posts</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: 'Weekly Newsletter: Tech Trends', platform: 'Email', time: 'Tomorrow 9:00 AM' },
                { title: 'Product Launch Announcement', platform: 'Twitter', time: 'Friday 2:00 PM' },
                { title: 'Behind the Scenes: Office Tour', platform: 'Instagram', time: 'Monday 10:00 AM' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div>
                    <p className="font-medium text-text-primary">{item.title}</p>
                    <p className="text-sm text-text-secondary">{item.platform} • {item.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              ))}
            </div>
            <Link to="/scheduler">
              <Button variant="outline" className="w-full mt-4">
                <Calendar className="w-4 h-4 mr-2" />
                View Schedule
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}