"use client"

import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'
import { ClientStatus } from '@/types/Client'

interface ClientFiltersProps {
  statusFilter: ClientStatus | 'all'
  searchTerm: string
  onStatusFilterChange: (value: ClientStatus | 'all') => void
  onSearchTermChange: (value: string) => void
  totalClients: number
  filteredCount: number
}

export default function ClientFilters({
  statusFilter,
  searchTerm,
  onStatusFilterChange,
  onSearchTermChange,
  totalClients,
  filteredCount
}: ClientFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg shadow-sm">
      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <label htmlFor="status-filter" className="text-sm font-medium text-gray-700">
            Filter by Status:
          </label>
          <Select value={statusFilter} onValueChange={onStatusFilterChange}>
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
        
        {/* Search Input */}
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      
      {/* Results Count */}
      <div className="text-sm text-gray-500">
        Showing {filteredCount} of {totalClients} clients
      </div>
    </div>
  )
} 