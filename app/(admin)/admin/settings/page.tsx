'use client'

import React, { useState, useEffect } from 'react'
import { Save, Bell, Shield, Truck, CreditCard, Globe, RefreshCw } from 'lucide-react'
import { toast } from 'react-hot-toast'

interface WebsiteSetting {
  key: string
  value: string
  description?: string | null
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'general' | 'delivery' | 'payment' | 'notifications' | 'appearance'>('general')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings')
      const data = await res.json()
      const settingsObj: Record<string, string> = {}
      data.forEach((s: WebsiteSetting) => {
        settingsObj[s.key] = s.value
      })
      setSettings(settingsObj)
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (!res.ok) throw new Error('Failed to save')
      toast.success('Settings saved successfully')
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const resetToDefaults = () => {
    const defaults = {
      site_title: 'Pavan Milk Dairy Products',
      site_description: 'Premium dairy products delivered fresh to your door',
      contact_phone: '+91 8522802935',
      contact_email: 'info@pavanmilk.com',
      business_address: 'Pune, Maharashtra, India',
      delivery_charge: '50',
      free_delivery_threshold: '999',
      default_delivery_time: '5:00 AM - 8:00 AM',
      currency: 'INR',
      tax_rate: '5',
      enable_cod: 'true',
      enable_upi: 'true',
      enable_card: 'true',
      razorpay_key_id: '',
      razorpay_key_secret: '',
      whatsapp_number: '+918522802935',
      order_confirmation_message: 'Thank you for your order! We will confirm shortly.',
      maintenance_mode: 'false',
    }
    setSettings(defaults)
    toast.success('Reset to defaults')
  }

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Shield },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Configure your store settings</p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={resetToDefaults} className="btn-secondary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset Defaults
          </button>
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 overflow-x-auto">
          <nav className="flex space-x-1 px-4" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-dairy-green text-dairy-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="text-lg font-semibold text-gray-900">Store Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Store Name</label>
                  <input
                    type="text"
                    value={settings.site_title || ''}
                    onChange={(e) => handleChange('site_title', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Store Description</label>
                  <textarea
                    value={settings.site_description || ''}
                    onChange={(e) => handleChange('site_description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Contact Phone</label>
                    <input
                      type="tel"
                      value={settings.contact_phone || ''}
                      onChange={(e) => handleChange('contact_phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Contact Email</label>
                    <input
                      type="email"
                      value={settings.contact_email || ''}
                      onChange={(e) => handleChange('contact_email', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Business Address</label>
                  <textarea
                    value={settings.business_address || ''}
                    onChange={(e) => handleChange('business_address', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">WhatsApp Integration</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">WhatsApp Business Number</label>
                  <input
                    type="tel"
                    value={settings.whatsapp_number || ''}
                    onChange={(e) => handleChange('whatsapp_number', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    placeholder="+918522802935"
                  />
                  <p className="text-sm text-gray-500 mt-1">Format: +91XXXXXXXXXX (without spaces)</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Order Confirmation Message</label>
                  <textarea
                    value={settings.order_confirmation_message || ''}
                    onChange={(e) => handleChange('order_confirmation_message', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System</h3>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.maintenance_mode === 'true'}
                    onChange={(e) => handleChange('maintenance_mode', e.target.checked.toString())}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Maintenance Mode</span>
                </label>
                <p className="text-sm text-gray-500 ml-8 mt-1">When enabled, customers cannot place orders</p>
              </div>
            </div>
          )}

          {/* Delivery Settings */}
          {activeTab === 'delivery' && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="text-lg font-semibold text-gray-900">Delivery Configuration</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Default Delivery Charge (₹)</label>
                    <input
                      type="number"
                      value={settings.delivery_charge || '50'}
                      onChange={(e) => handleChange('delivery_charge', e.target.value)}
                      min="0"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Free Delivery Threshold (₹)</label>
                    <input
                      type="number"
                      value={settings.free_delivery_threshold || '999'}
                      onChange={(e) => handleChange('free_delivery_threshold', e.target.value)}
                      min="0"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Default Delivery Time Window</label>
                  <input
                    type="text"
                    value={settings.default_delivery_time || '5:00 AM - 8:00 AM'}
                    onChange={(e) => handleChange('default_delivery_time', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Areas</h3>
                <p className="text-gray-600 mb-4">
                  Manage delivery areas, charges, and availability from the <a href="/admin/delivery" className="text-dairy-green hover:underline font-medium">Delivery Areas</a> page.
                </p>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-700">
                    <strong>Tip:</strong> Set different delivery charges and minimum order amounts for each area.
                    Free delivery can be configured per area or globally via the threshold above.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Payment Settings */}
          {activeTab === 'payment' && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
              <div className="space-y-4">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.enable_cod !== 'false'}
                    onChange={(e) => handleChange('enable_cod', e.target.checked.toString())}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Cash on Delivery (COD)</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.enable_upi === 'true'}
                    onChange={(e) => handleChange('enable_upi', e.target.checked.toString())}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">UPI Payments</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={settings.enable_card === 'true'}
                    onChange={(e) => handleChange('enable_card', e.target.checked.toString())}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Card / Net Banking</span>
                </label>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Razorpay Configuration</h3>
                <p className="text-gray-600 mb-4">
                  Configure your Razorpay credentials for online payments.
                  <a href="https://dashboard.razorpay.com/" target="_blank" rel="noopener noreferrer" className="text-dairy-green hover:underline">Get your keys from Razorpay Dashboard</a>
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Razorpay Key ID</label>
                    <input
                      type="text"
                      value={settings.razorpay_key_id || ''}
                      onChange={(e) => handleChange('razorpay_key_id', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      placeholder="rzp_test_XXXXXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Razorpay Key Secret</label>
                    <input
                      type="password"
                      value={settings.razorpay_key_secret || ''}
                      onChange={(e) => handleChange('razorpay_key_secret', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      placeholder="••••••••••••••••"
                    />
                    <p className="text-sm text-gray-500 mt-1">Stored securely. Never exposed to frontend.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Currency & Tax</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Currency</label>
                    <input
                      type="text"
                      value={settings.currency || 'INR'}
                      onChange={(e) => handleChange('currency', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Tax Rate (%)</label>
                    <input
                      type="number"
                      value={settings.tax_rate || '5'}
                      onChange={(e) => handleChange('tax_rate', e.target.value)}
                      min="0"
                      max="100"
                      step="0.1"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="text-lg font-semibold text-gray-900">Notification Templates</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">New Order Alert</label>
                  <textarea
                    value={settings.new_order_template || 'New order received: {orderNumber} - {customerName} - ₹{totalAmount}'}
                    onChange={(e) => handleChange('new_order_template', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500 mt-1">Variables: {'{orderNumber}, {customerName}, {totalAmount}, {deliveryArea}'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Order Status Update</label>
                  <textarea
                    value={settings.status_update_template || 'Your order {orderNumber} is now {status}. Expected delivery: {deliveryTime}'}
                    onChange={(e) => handleChange('status_update_template', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500 mt-1">Variables: {'{orderNumber}, {status}, {deliveryTime}, {trackingUrl}'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Delivery Confirmation</label>
                  <textarea
                    value={settings.delivery_confirmed_template || 'Your order {orderNumber} has been delivered. Thank you for choosing Pavan Milk!'}
                    onChange={(e) => handleChange('delivery_confirmed_template', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Channels</h3>
                <div className="space-y-3">
                  {[
                    { key: 'notify_whatsapp', label: 'WhatsApp Notifications', desc: 'Send order updates via WhatsApp Business API' },
                    { key: 'notify_sms', label: 'SMS Notifications', desc: 'Send order updates via SMS gateway' },
                    { key: 'notify_email', label: 'Email Notifications', desc: 'Send order confirmations and updates via email' },
                    { key: 'notify_push', label: 'Push Notifications', desc: 'Send real-time updates to mobile app users' },
                  ].map((channel) => (
                    <label key={channel.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-900">{channel.label}</p>
                        <p className="text-sm text-gray-500">{channel.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings[channel.key] === 'true'}
                        onChange={(e) => handleChange(channel.key, e.target.checked.toString())}
                        className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="text-lg font-semibold text-gray-900">Brand Customization</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Primary Color</label>
                  <input
                    type="color"
                    value={settings.primary_color || '#2e8b57'}
                    onChange={(e) => handleChange('primary_color', e.target.value)}
                    className="w-full h-12 border border-gray-200 rounded-xl cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Secondary Color</label>
                  <input
                    type="color"
                    value={settings.secondary_color || '#ffffff'}
                    onChange={(e) => handleChange('secondary_color', e.target.value)}
                    className="w-full h-12 border border-gray-200 rounded-xl cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Logo URL</label>
                  <input
                    type="url"
                    value={settings.logo_url || ''}
                    onChange={(e) => handleChange('logo_url', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Favicon URL</label>
                  <input
                    type="url"
                    value={settings.favicon_url || ''}
                    onChange={(e) => handleChange('favicon_url', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    placeholder="https://example.com/favicon.ico"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center space-x-3 p-4 bg-white rounded-lg border border-gray-200">
                    <div className="w-12 h-12 bg-dairy-green rounded-xl flex items-center justify-center">
                      <span className="text-white text-xl font-bold">M</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{settings.site_title || 'Pavan Milk Dairy Products'}</p>
                      <p className="text-sm text-gray-500">{settings.site_description || 'Premium dairy products delivered fresh'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}