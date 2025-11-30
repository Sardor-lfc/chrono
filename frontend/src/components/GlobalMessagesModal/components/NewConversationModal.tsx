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
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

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
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-md"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="flex items-center gap-2"
            style={{ color: textColor }}
          >
            <Plus className="h-5 w-5" style={{ color: themeColors.primary }} />
            Start New Conversation
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4"
              style={{ color: subtextColor }}
            />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
              style={{
                backgroundColor: themeColors.background,
                borderColor: getBorderColor(themeColors.accent, '30'),
                color: textColor
              }}
            />
          </div>

          <ScrollArea className="h-80">
            <div className="space-y-2">
              {teamLoading ? (
                <div className="text-center py-8">
                  <p style={{ color: subtextColor }}>Loading team members...</p>
                </div>
              ) : teamError ? (
                <div className="text-center py-8">
                  <p style={{ color: themeColors.accent }}>{teamError}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => window.location.reload()}
                    style={{
                      borderColor: themeColors.primary,
                      color: themeColors.primary
                    }}
                  >
                    Retry
                  </Button>
                </div>
              ) : availableUsers.length > 0 ? (
                availableUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => onUserSelect(user)}
                    className="p-3 rounded-lg cursor-pointer transition-colors"
                    style={{
                      backgroundColor: getBorderColor(themeColors.secondary, '05'),
                      border: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
                      ':hover': {
                        backgroundColor: getBorderColor(themeColors.secondary, '15')
                      }
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = getBorderColor(themeColors.secondary, '15')
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = getBorderColor(themeColors.secondary, '05')
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar
                          className={AVATAR_SIZES.MEDIUM}
                          style={{
                            border: `2px solid ${themeColors.primary}`
                          }}
                        >
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback
                            style={{
                              backgroundColor: getBorderColor(themeColors.primary, '20'),
                              color: themeColors.primary
                            }}
                          >
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <div
                            className={`absolute -bottom-1 -right-1 ${ONLINE_INDICATOR_SIZE} rounded-full`}
                            style={{
                              backgroundColor: themeColors.accent,
                              border: `2px solid ${themeColors.background}`
                            }}
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4
                            className="font-medium text-sm truncate"
                            style={{ color: textColor }}
                          >
                            {user.name}
                          </h4>
                          <span className="text-xs" style={{ color: subtextColor }}>
                            {user.isOnline ? UI_TEXT.ONLINE : UI_TEXT.OFFLINE}
                          </span>
                        </div>
                        <p className="text-sm truncate" style={{ color: subtextColor }}>
                          {user.role}
                        </p>
                        <p className="text-xs truncate" style={{ color: subtextColor }}>
                          {user.email}
                        </p>
                        {user.department && (
                          <Badge
                            variant="secondary"
                            className="mt-1 text-xs"
                            style={{
                              backgroundColor: getBorderColor(themeColors.secondary, '20'),
                              color: textColor
                            }}
                          >
                            {user.department}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : searchTerm ? (
                <div className="text-center py-8">
                  <p style={{ color: subtextColor }}>
                    No users found matching "{searchTerm}"
                  </p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p style={{ color: subtextColor }}>No team members available</p>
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
