"use client"

import React, { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import AddClientForm from '@/components/AddClientForm'
import { Client, CreateClientData, Project, Team, ClientStatus } from '@/types/Client'
import { fetchClients, createClient } from '@/lib/api'
import { mapClientEntryToClient, mapCreateClientToClientEntry } from '@/lib/clientMapper'
import { 
  Users, 
  Clock, 
  DollarSign, 
  Activity, 
  Search,
  MoreVertical,
  Calendar,
  MapPin,
  Loader2
} from 'lucide-react'

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([])
  const [filteredClients, setFilteredClients] = useState<Client[]>([])
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'all'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const availableProjects: Project[] = [
    
  ]

  const availableTeams: Team[] = [
    
  ]
  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      setLoading(true)
      setError(null)
      const clientEntries = await fetchClients()
      const mappedClients = clientEntries.map(mapClientEntryToClient)
      setClients(mappedClients)
    } catch (err) {
      setError('Failed to load clients. Please check if the Spring Boot server is running.')
      console.error('Error loading clients:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = clients
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(client => client.status === statusFilter)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(client => 
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredClients(filtered)
  }, [clients, statusFilter, searchTerm])

  const handleAddClient = async (clientData: CreateClientData) => {
    try {
      setLoading(true)
      setError(null)
      
      const clientEntryData = mapCreateClientToClientEntry(clientData)
      const createdClientEntry = await createClient(clientEntryData)
      
      const newClient = mapClientEntryToClient(createdClientEntry)
      setClients(prev => [...prev, newClient])
      
    } catch (err) {
      setError('Failed to create client. Please check if the Spring Boot server is running.')
      console.error('Error creating client:', err)
    } finally {
      setLoading(false)
    }
  }

  const getTeamName = (teamId: string) => {
    return availableTeams.find(team => team.id === teamId)?.name || 'Unknown Team'
  }

  const getProjectNames = (projectIds: string[]) => {
    return projectIds.map(id => availableProjects.find(p => p.id === id)?.name || 'Unknown').join(', ')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getStatusBadgeVariant = (status: ClientStatus) => {
    return status === 'active' ? 'default' : 'secondary'
  }

  const totalActiveClients = clients.filter(c => c.status === 'active').length
  const totalBillableAmount = clients.reduce((sum, client) => sum + client.billableAmount, 0)
  const totalHoursSpent = clients.reduce((sum, client) => sum + client.timeSpent, 0)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Client Management</h1>
            <p className="text-gray-600 mt-1">Manage your clients and track their projects</p>
          </div>
          <AddClientForm
            onAddClient={handleAddClient}
            projects={availableProjects}
            teams={availableTeams}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalActiveClients}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalBillableAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Tracked</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHoursSpent}h</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${clients.length > 0 ? Math.round(clients.reduce((sum, c) => sum + c.hourlyRate, 0) / clients.length) : 0}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center gap-2">
              <label htmlFor="status-filter" className="text-sm font-medium text-gray-700">
                Filter by Status:
              </label>
              <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientStatus | 'all')}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Clients" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Clients</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="text-sm text-gray-500">
            Showing {filteredClients.length} of {clients.length} clients
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p>{error}</p>
            <button 
              onClick={loadClients}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Clients</h2>
              {loading && (
                <div className="flex items-center text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Loading...
                </div>
              )}
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredClients.map((client) => (
              <div key={client.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                        {client.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
                        <Badge variant={getStatusBadgeVariant(client.status)}>
                          {client.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Projects: {getProjectNames(client.projects)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-8">
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        {getTeamName(client.team)}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(client.lastActivity)}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {client.timeSpent}h / {client.hours}h
                      </div>
                      <div className="text-sm text-gray-500">
                        {Math.round((client.timeSpent / client.hours) * 100)}% used
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-semibold text-green-600">
                        ${client.billableAmount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        ${client.hourlyRate}/hr
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredClients.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="text-gray-500">
                {searchTerm || statusFilter !== 'all' 
                  ? 'No clients match your current filters.' 
                  : 'No clients found. Add your first client to get started.'
                }
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}