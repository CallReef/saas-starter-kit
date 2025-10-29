'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/providers/AuthProvider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CreditCard, Download, Settings, AlertCircle } from 'lucide-react'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'

interface Subscription {
  id: number
  status: string
  current_period_end: string
  cancel_at_period_end: boolean
  stripe_price_id: string
}

export default function BillingPage() {
  const { user } = useAuth()
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchSubscriptions()
    }
  }, [user])

  const fetchSubscriptions = async () => {
    try {
      const response = await api.get('/billing/subscriptions')
      setSubscriptions(response.data)
    } catch (error) {
      toast.error('Failed to fetch subscriptions')
    } finally {
      setLoading(false)
    }
  }

  const handleCheckout = async (priceId: string) => {
    try {
      const response = await api.post('/billing/checkout', { price_id: priceId })
      window.location.href = response.data.checkout_url
    } catch (error) {
      toast.error('Failed to start checkout')
    }
  }

  const handleCancelSubscription = async (subscriptionId: number) => {
    try {
      await api.post(`/billing/cancel-subscription/${subscriptionId}`)
      toast.success('Subscription will be canceled at the end of the current period')
      fetchSubscriptions()
    } catch (error) {
      toast.error('Failed to cancel subscription')
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h1>
          <p className="text-gray-600">You need to be signed in to view billing information.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <h1 className="ml-3 text-2xl font-bold text-gray-900">Billing & Subscriptions</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Subscription */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5" />
                    Current Subscription
                  </CardTitle>
                  <CardDescription>
                    Manage your active subscriptions and billing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                    </div>
                  ) : subscriptions.length === 0 ? (
                    <div className="text-center py-8">
                      <AlertCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No active subscriptions</h3>
                      <p className="text-gray-500 mb-4">Get started with one of our plans</p>
                      <div className="space-y-2">
                        <Button onClick={() => handleCheckout('price_pro')} className="w-full">
                          Start Pro Plan - $29/month
                        </Button>
                        <Button onClick={() => handleCheckout('price_enterprise')} variant="outline" className="w-full">
                          Start Enterprise Plan - $99/month
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {subscriptions.map((subscription) => (
                        <div key={subscription.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold">
                                {subscription.stripe_price_id === 'price_pro' ? 'Pro Plan' : 'Enterprise Plan'}
                              </h4>
                              <p className="text-sm text-gray-500">
                                Status: <span className="capitalize">{subscription.status}</span>
                              </p>
                              <p className="text-sm text-gray-500">
                                Next billing: {new Date(subscription.current_period_end).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              {subscription.cancel_at_period_end ? (
                                <span className="text-sm text-orange-600 font-medium">
                                  Cancels at period end
                                </span>
                              ) : (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleCancelSubscription(subscription.id)}
                                >
                                  Cancel
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Billing Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="mr-2 h-4 w-4" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="mr-2 h-4 w-4" />
                    Update Payment Method
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Billing History
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Have questions about billing or need to make changes to your subscription?
                  </p>
                  <Button variant="outline" className="w-full">
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
