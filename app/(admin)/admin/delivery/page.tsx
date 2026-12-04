'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Plus,
  Search,
  Edit,
  Trash2,
  MapPin,
  Truck,
  ToggleLeft,
  ToggleRight,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface DeliveryArea {
  id: string
  name: string
  city?: string | null
  state?: string | null
  deliveryCharge: number
  minimumOrder: number
  isAvailable: boolean
  createdAt: string
}

export default function AdminDeliveryPage() {
  const [areas, setAreas] = useState<DeliveryArea[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingArea, setEditingArea] = useState<DeliveryArea | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    city: '',
    state: '',
    deliveryCharge: 50,
    minimumOrder: 500,
    isAvailable: true,
  })

  useEffect(() => {
    fetchAreas()
  }, [])

  const fetchAreas = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/delivery-areas')
      const data = await res.json()
      setAreas(data)
    } catch (error) {
      console.error('Failed to fetch areas:', error)
      setAreas([
        { id: '1', name: 'Central Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true, createdAt: new Date().toISOString() },
        { id: '2', name: 'East Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true, createdAt: new Date().toISOString() },
        { id: '3', name: 'West Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true, createdAt: new Date().toISOString() },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      toast.error('Area name is required')
      return
    }

    const isEditing = !!editingArea
    const url = isEditing ? `/api/admin/delivery-areas/${editingArea.id}` : '/api/admin/delivery-areas'
    const method = isEditing ? 'PATCH' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'ContentType': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error('Failed to save')

      toast.success(isEditing ? 'Area updated' : 'Area created')
      setShowModal(false)
      setEditingArea(null)
      resetForm()
      fetchAreas()
    } catch (error) {
      toast.error('Failed to save area')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      city: '',
      state: '',
      deliveryCharge: 50,
      minimumOrder: 500,
      isAvailable: true,
    })
  }

  const openEditModal = (area: DeliveryArea) => {
    setEditingArea(area)
    setFormData({
      name: area.name,
      city: area.city || '',
      state: area.state || '',
      deliveryCharge: area.deliveryCharge,
      minimumOrder: area.minimumOrder,
      isAvailable: area.isAvailable,
    })
    setShowModal(true)
  }

  const openCreateModal = () => {
    setEditingArea(null)
    resetForm()
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this delivery area?')) return

    setDeletingId(id)
    try {
      const res = await fetch(`/api/admin/delivery-areas/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Area deleted')
      fetchAreas()
    } catch (error) {
      toast.error('Failed to delete area')
    } finally {
      setDeletingId(null)
    }
  }

  const toggleAvailability = async (area: DeliveryArea) => {
    try {
      const res = await fetch(`/api/admin/delivery-areas/${area.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isAvailable: !area.isAvailable })
      })
      if (!res.ok) throw new Error('Failed to update')
      toast.success(`Area ${!area.isAvailable ? 'activated' : 'deactivated'}`)
      fetchAreas()
    } catch (error) {
      toast.error('Failed to update area')
    }
  }

  const filteredAreas = areas.filter(area =>
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.city?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toast = {
    success: (msg: string) => console.log('Success:', msg),
    error: (msg: string) => console.log('Error:', msg)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Delivery Areas</h1>
          <p className="text-gray-500 mt-1">Manage delivery coverage and charges</p>
        </div>
        <button onClick={openCreateModal} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Area
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search areas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
          />
        </div>
      </div>

      {/* Areas Table */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                </div>
                <div className="w-24 h-8 bg-gray-200 rounded" />
                <div className="w-24 h-8 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : filteredAreas.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Area Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Delivery Charge</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Min Order</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAreas.map((area) => (
                  <tr key={area.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-dairy-green/10 rounded-xl flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-dairy-green" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{area.name}</p>
                          <p className="text-sm text-gray-500">ID: {area.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-700">{area.city || 'N/A'}</p>
                      <p className="text-sm text-gray-500">{area.state || ''}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">
                        {formatCurrency(area.deliveryCharge)}
                        {area.deliveryCharge === 0 && ' (Free)'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{formatCurrency(area.minimumOrder)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleAvailability(area)}
                        disabled={deletingId === area.id}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          area.isAvailable
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {area.isAvailable ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                            Active
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
                            Inactive
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => openEditModal(area)}
                          className="p-2 text-gray-500 hover:text-dairy-green hover:bg-gray-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(area.id)}
                          disabled={deletingId === area.id}
                          className={`p-2 rounded-lg transition-colors ${deletingId === area.id ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-red-600 hover:bg-gray-100'}`}
                          title="Delete"
                        >
                          {deletingId === area.id ? (
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No delivery areas found</h3>
            <p className="text-gray-500 mb-6">Add your first delivery area to start accepting orders</p>
            <button onClick={openCreateModal} className="btn-primary inline-flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Delivery Area</span>
            </button>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingArea ? 'Edit Delivery Area' : 'Add Delivery Area'}
              </h2>
              <button
                onClick={() => { setShowModal(false); setEditingArea(null); resetForm(); }}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Area Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Central Area, Baner, Hinjewadi"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="e.g., Pune"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                    placeholder="e.g., Maharashtra"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Delivery Charge (₹)</label>
                  <input
                    type="number"
                    value={formData.deliveryCharge}
                    onChange={(e) => setFormData(prev => ({ ...prev, deliveryCharge: parseInt(e.target.value) || 0 }))}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Minimum Order (₹)</label>
                  <input
                    type="number"
                    value={formData.minimumOrder}
                    onChange={(e) => setFormData(prev => ({ ...prev, minimumOrder: parseInt(e.target.value) || 0 }))}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData(prev => ({ ...prev, isAvailable: e.target.checked }))}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Area is available for delivery</span>
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); setEditingArea(null); resetForm(); }}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  {editingArea ? 'Update Area' : 'Create Area'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}