import React from 'react'
import { Check, Sparkles, Crown, Users } from 'lucide-react'
import { Card, CardHeader, CardContent } from '../components/Card'
import { Button } from '../components/Button'

export function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Sparkles,
      description: 'Perfect for getting started with AI content creation',
      features: [
        '10 AI generations per month',
        'Basic content scheduling',
        'Email support',
        '1 social platform connection',
        'Basic analytics'
      ],
      limitations: [
        'Limited AI generations',
        'Basic scheduling only',
        'No team collaboration'
      ],
      buttonText: 'Get Started Free',
      buttonVariant: 'outline' as const,
      popular: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      icon: Crown,
      description: 'Everything you need for professional content creation',
      features: [
        'Unlimited AI generations',
        'Advanced content scheduling',
        'All social platform integrations',
        'Content repurposing tools',
        'Advanced analytics',
        'Priority support',
        'Custom templates',
        'Brand voice training'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      buttonVariant: 'primary' as const,
      popular: true
    },
    {
      name: 'Teams',
      price: '$49',
      period: 'per month',
      icon: Users,
      description: 'Built for teams and agencies managing multiple brands',
      features: [
        'Everything in Pro',
        'Team collaboration tools',
        'Multi-brand management',
        'Advanced workflow automation',
        'Custom AI training',
        'White-label options',
        'Dedicated account manager',
        'Custom integrations'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      buttonVariant: 'secondary' as const,
      popular: false
    }
  ]

  return (
    <div className="container-app py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-display text-text-primary mb-4">
          Choose Your Plan
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Start free and scale as you grow. All plans include our core AI-powered content creation features.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {plans.map((plan) => {
          const Icon = plan.icon
          return (
            <Card 
              key={plan.name} 
              variant="elevated" 
              className={`relative ${plan.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                  plan.popular ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-heading1 text-text-primary mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                  <span className="text-text-secondary ml-1">/{plan.period}</span>
                </div>
                <p className="text-text-secondary text-sm">{plan.description}</p>
              </CardHeader>
              
              <CardContent>
                <Button 
                  variant={plan.buttonVariant}
                  className="w-full mb-6"
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-text-primary">Included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* FAQ Section */}
      <Card variant="elevated" className="max-w-3xl mx-auto">
        <CardHeader>
          <h2 className="text-heading1 text-text-primary text-center">Frequently Asked Questions</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {[
              {
                question: "Can I change plans anytime?",
                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences."
              },
              {
                question: "What happens if I exceed my AI generation limit?",
                answer: "On the Free plan, you'll need to wait until the next month or upgrade to Pro. Pro and Teams plans have unlimited generations."
              },
              {
                question: "Do you offer refunds?",
                answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll provide a full refund."
              },
              {
                question: "Can I use my own API keys?",
                answer: "Pro and Teams plans support bringing your own OpenAI API keys for additional customization and control."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                <h3 className="font-semibold text-text-primary mb-2">{faq.question}</h3>
                <p className="text-text-secondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}