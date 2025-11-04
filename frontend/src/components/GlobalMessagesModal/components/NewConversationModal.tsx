import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Search, Plus } from 'lucide-react'
import { AvailableUser } from '../types'
import { getInitials } from '../utils'
import { AVATAR_SIZES, ONLINE_INDICATOR_SIZE, UI_TEXT } from '../constants'

interface NewConversationModalProps {
  isOpen: boolean
  onClose: () => void
  availableUsers: AvailableUser[]
  searchTerm: string
  onSearchChange: (value: string) => void
  onUserSelect: (user: AvailableUser) => void
  teamLoading: boolean
  teamError: string | null
}

/**
 * Modal for starting new conversation with team members
 */
const NewConversationModal: React.FC<NewConversationModalProps> = ({
  isOpen,
  onClose,
  availableUsers,
  searchTerm,
  onSearchChange,
  onUserSelect,
  teamLoading,
  teamError
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Start New Conversation
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>

          <ScrollArea className="h-80">
            <div className="space-y-2">
              {teamLoading ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Loading team members...</p>
                </div>
              ) : teamError ? (
                <div className="text-center py-8">
                  <p className="text-red-500">{teamError}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => window.location.reload()}
                  >
                    Retry
                  </Button>
                </div>
              ) : availableUsers.length > 0 ? (
                availableUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => onUserSelect(user)}
                    className="p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className={AVATAR_SIZES.MEDIUM}>
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <div className={`absolute -bottom-1 -right-1 ${ONLINE_INDICATOR_SIZE} bg-green-500 border-2 border-white rounded-full`} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm truncate">{user.name}</h4>
                          <span className="text-xs text-gray-500">
                            {user.isOnline ? UI_TEXT.ONLINE : UI_TEXT.OFFLINE}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{user.role}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        {user.department && (
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {user.department}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : searchTerm ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No users found matching "{searchTerm}"</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No team members available</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default NewConversationModal
