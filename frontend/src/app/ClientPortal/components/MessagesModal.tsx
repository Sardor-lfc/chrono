import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { MessageCircle, Send } from 'lucide-react'

interface MessagesModalProps {
  isOpen: boolean
  onClose: () => void
}

const MessagesModal: React.FC<MessagesModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Messages</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-6 text-center">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium mb-2">Messages Center</h3>
            <p className="text-gray-600 mb-4">
              Stay connected with your team and manage all communications in one place.
            </p>
            <div className="space-y-2">
              <Button className="w-full gap-2">
                <MessageCircle className="h-4 w-4" />
                View All Conversations
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Send className="h-4 w-4" />
                Start New Conversation
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MessagesModal 