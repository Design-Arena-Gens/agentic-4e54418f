'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, Shield, Phone, MapPin, Activity, Clock, CheckCircle, XCircle } from 'lucide-react'

interface Alert {
  id: string
  type: 'medical' | 'security' | 'fire' | 'evacuation'
  location: string
  timestamp: Date
  status: 'active' | 'resolved'
  reportedBy: string
}

export default function PanicButtonDashboard() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [activeAlerts, setActiveAlerts] = useState(0)
  const [isPanicMode, setIsPanicMode] = useState(false)

  useEffect(() => {
    const active = alerts.filter(a => a.status === 'active').length
    setActiveAlerts(active)
    setIsPanicMode(active > 0)
  }, [alerts])

  const triggerPanicButton = (type: Alert['type']) => {
    const newAlert: Alert = {
      id: Date.now().toString(),
      type,
      location: 'Main Building - Floor 3',
      timestamp: new Date(),
      status: 'active',
      reportedBy: 'User Dashboard'
    }
    setAlerts([newAlert, ...alerts])
  }

  const resolveAlert = (id: string) => {
    setAlerts(alerts.map(alert =>
      alert.id === id ? { ...alert, status: 'resolved' } : alert
    ))
  }

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'medical': return 'bg-red-600'
      case 'security': return 'bg-orange-600'
      case 'fire': return 'bg-red-700'
      case 'evacuation': return 'bg-purple-600'
    }
  }

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'medical': return <Activity className="w-6 h-6" />
      case 'security': return <Shield className="w-6 h-6" />
      case 'fire': return <AlertTriangle className="w-6 h-6" />
      case 'evacuation': return <MapPin className="w-6 h-6" />
    }
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isPanicMode ? 'bg-red-950' : 'bg-gray-900'}`}>
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-10 h-10 text-blue-400" />
              <div>
                <h1 className="text-3xl font-bold text-white">DHA Emergency Dashboard</h1>
                <p className="text-gray-400 text-sm">Defense Housing Authority Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-lg font-semibold ${activeAlerts > 0 ? 'bg-red-600 animate-pulse-fast' : 'bg-green-600'}`}>
                <span className="text-white text-lg">{activeAlerts} Active Alert{activeAlerts !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Panic Buttons Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <AlertTriangle className="w-6 h-6 mr-2 text-yellow-400" />
            Emergency Panic Buttons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Medical Emergency */}
            <button
              onClick={() => triggerPanicButton('medical')}
              className="group relative bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-2xl p-8 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-red-400 rounded-2xl opacity-0 group-hover:opacity-20 animate-pulse"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <Activity className="w-16 h-16 text-white" />
                <span className="text-xl font-bold text-white">MEDICAL</span>
                <span className="text-sm text-red-100">Emergency Medical Assistance</span>
              </div>
            </button>

            {/* Security Threat */}
            <button
              onClick={() => triggerPanicButton('security')}
              className="group relative bg-gradient-to-br from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 rounded-2xl p-8 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-orange-400 rounded-2xl opacity-0 group-hover:opacity-20 animate-pulse"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <Shield className="w-16 h-16 text-white" />
                <span className="text-xl font-bold text-white">SECURITY</span>
                <span className="text-sm text-orange-100">Security Threat Alert</span>
              </div>
            </button>

            {/* Fire Emergency */}
            <button
              onClick={() => triggerPanicButton('fire')}
              className="group relative bg-gradient-to-br from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 rounded-2xl p-8 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-red-400 rounded-2xl opacity-0 group-hover:opacity-20 animate-pulse"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <AlertTriangle className="w-16 h-16 text-white" />
                <span className="text-xl font-bold text-white">FIRE</span>
                <span className="text-sm text-red-100">Fire Emergency Alert</span>
              </div>
            </button>

            {/* Evacuation */}
            <button
              onClick={() => triggerPanicButton('evacuation')}
              className="group relative bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 rounded-2xl p-8 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-purple-400 rounded-2xl opacity-0 group-hover:opacity-20 animate-pulse"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <MapPin className="w-16 h-16 text-white" />
                <span className="text-xl font-bold text-white">EVACUATION</span>
                <span className="text-sm text-purple-100">Immediate Evacuation</span>
              </div>
            </button>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center space-x-3 mb-2">
              <Phone className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Emergency Services</h3>
            </div>
            <p className="text-3xl font-bold text-blue-400">1122</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center space-x-3 mb-2">
              <Shield className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-semibold text-white">DHA Security</h3>
            </div>
            <p className="text-3xl font-bold text-green-400">111-342-342</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center space-x-3 mb-2">
              <Activity className="w-6 h-6 text-red-400" />
              <h3 className="text-lg font-semibold text-white">Medical Emergency</h3>
            </div>
            <p className="text-3xl font-bold text-red-400">115</p>
          </div>
        </div>

        {/* Alert History */}
        <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden">
          <div className="px-6 py-4 bg-gray-750 border-b border-gray-700">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Clock className="w-6 h-6 mr-2 text-blue-400" />
              Alert History
            </h2>
          </div>
          <div className="divide-y divide-gray-700">
            {alerts.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No alerts. System is operational.</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`px-6 py-4 transition-colors ${alert.status === 'active' ? 'bg-gray-800' : 'bg-gray-850 opacity-60'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`${getAlertColor(alert.type)} rounded-lg p-3 ${alert.status === 'active' ? 'animate-pulse-fast' : ''}`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-semibold text-white uppercase">{alert.type} Emergency</h3>
                          {alert.status === 'active' ? (
                            <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded animate-pulse-fast">
                              ACTIVE
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">
                              RESOLVED
                            </span>
                          )}
                        </div>
                        <div className="space-y-1 text-sm text-gray-400">
                          <p className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {alert.location}
                          </p>
                          <p className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {alert.timestamp.toLocaleString()}
                          </p>
                          <p>Reported by: {alert.reportedBy}</p>
                        </div>
                      </div>
                    </div>
                    {alert.status === 'active' && (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
                      >
                        <CheckCircle className="w-5 h-5" />
                        <span>Resolve</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Active Alert Banner */}
      {isPanicMode && (
        <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white py-4 shadow-lg animate-pulse-fast">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-3">
            <AlertTriangle className="w-6 h-6" />
            <span className="text-xl font-bold">EMERGENCY ALERT ACTIVE - AUTHORITIES NOTIFIED</span>
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      )}
    </div>
  )
}
