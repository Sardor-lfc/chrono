"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MessageCircle, 
  Reply, 
  Heart, 
  Paperclip, 
  Send, 
  Smile, 
  AtSign,
  File,
  Image,
  Download,
  X,
  MoreHorizontal
} from 'lucide-react'
import { format } from 'date-fns'

interface Comment {
  id: string
  author: {
    name: string
    avatar: string
    role: string
  }
  content: string
  timestamp: Date
  mentions: string[]
  attachments?: {
    id: string
    name: string
    type: 'image' | 'file'
    size: string
    url: string
  }[]
  replies?: Comment[]
  likes: number
  isLiked: boolean
}

interface CommentSystemProps {
  projectId: string
  taskId?: string
}

const CommentSystem = ({ projectId, taskId }: CommentSystemProps) => {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: {
        name: 'Sarah Chen',
        avatar: '/api/placeholder/32/32',
        role: 'Designer'
      },
      content: 'Hey @marcus, I\'ve uploaded the latest mockups. Can you review the navigation flow?',
      timestamp: new Date('2024-01-15T10:30:00'),
      mentions: ['marcus'],
      attachments: [
        {
          id: '1',
          name: 'navigation-mockup.figma',
          type: 'file',
          size: '2.4 MB',
          url: '#'
        },
        {
          id: '2',
          name: 'hero-section.png',
          type: 'image',
          size: '1.2 MB',
          url: '/api/placeholder/300/200'
        }
      ],
      likes: 3,
      isLiked: true,
      replies: [
        {
          id: '2',
          author: {
            name: 'Marcus Rodriguez',
            avatar: '/api/placeholder/32/32',
            role: 'Developer'
          },
          content: 'Looks great! The navigation is much cleaner now. I\'ll start implementing this today.',
          timestamp: new Date('2024-01-15T11:15:00'),
          mentions: [],
          likes: 1,
          isLiked: false
        }
      ]
    },
    {
      id: '3',
      author: {
        name: 'Emily Watson',
        avatar: '/api/placeholder/32/32',
        role: 'Project Manager'
      },
      content: 'Great progress team! We\'re on track for the milestone. @sarah @marcus keep up the excellent work!',
      timestamp: new Date('2024-01-15T14:20:00'),
      mentions: ['sarah', 'marcus'],
      likes: 5,
      isLiked: true
    }
  ])

  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [showMentions, setShowMentions] = useState(false)
  const [attachments, setAttachments] = useState<File[]>([])

  const teamMembers = [
    { id: 'sarah', name: 'Sarah Chen', avatar: '/api/placeholder/32/32' },
    { id: 'marcus', name: 'Marcus Rodriguez', avatar: '/api/placeholder/32/32' },
    { id: 'emily', name: 'Emily Watson', avatar: '/api/placeholder/32/32' },
    { id: 'david', name: 'David Kim', avatar: '/api/placeholder/32/32' }
  ]

  const handleSubmitComment = () => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now().toString(),
      author: {
        name: 'You',
        avatar: '/api/placeholder/32/32',
        role: 'Team Member'
      },
      content: newComment,
      timestamp: new Date(),
      mentions: [],
      likes: 0,
      isLiked: false
    }

    if (replyingTo) {
      setComments(prev => prev.map(c => 
        c.id === replyingTo 
          ? { ...c, replies: [...(c.replies || []), comment] }
          : c
      ))
      setReplyingTo(null)
    } else {
      setComments(prev => [comment, ...prev])
    }

    setNewComment('')
    setAttachments([])
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setAttachments(prev => [...prev, ...files])
  }

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  const renderComment = (comment: Comment, isReply = false) => (
    <div key={comment.id} className={`${isReply ? 'ml-12 mt-3' : 'mb-6'}`}>
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
          <AvatarFallback>{comment.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-lg border p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-gray-900">{comment.author.name}</span>
              <Badge variant="secondary" className="text-xs">
                {comment.author.role}
              </Badge>
              <span className="text-xs text-gray-500">
                {format(comment.timestamp, 'MMM d, h:mm a')}
              </span>
              {comment.mentions.length > 0 && (
                <Badge variant="outline" className="text-xs gap-1">
                  <AtSign className="h-3 w-3" />
                  {comment.mentions.length}
                </Badge>
              )}
            </div>
            
            <div className="text-gray-700 mb-3">
              {comment.content.split(' ').map((word, index) => 
                word.startsWith('@') ? (
                  <span key={index} className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                    {word}
                  </span>
                ) : (
                  <span key={index}>{word} </span>
                )
              )}
            </div>
            
            {comment.attachments && comment.attachments.length > 0 && (
              <div className="space-y-2 mb-3">
                {comment.attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                    {attachment.type === 'image' ? (
                      <div className="flex items-center gap-3">
                        <Image className="h-8 w-8 text-blue-500" />
                        <img 
                          src={attachment.url} 
                          alt={attachment.name}
                          className="h-16 w-24 object-cover rounded"
                        />
                      </div>
                    ) : (
                      <File className="h-8 w-8 text-gray-500" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{attachment.name}</p>
                      <p className="text-xs text-gray-500">{attachment.size}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center gap-4 text-sm">
              <Button 
                variant="ghost" 
                size="sm" 
                className={`gap-1 ${comment.isLiked ? 'text-red-500' : 'text-gray-500'}`}
              >
                <Heart className={`h-4 w-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                {comment.likes}
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-gray-500"
                onClick={() => setReplyingTo(comment.id)}
              >
                <Reply className="h-4 w-4" />
                Reply
              </Button>
              
              <Button variant="ghost" size="sm" className="text-gray-500">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 space-y-3">
              {comment.replies.map(reply => renderComment(reply, true))}
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Comments ({comments.length + comments.reduce((sum, c) => sum + (c.replies?.length || 0), 0)})
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* New Comment Input */}
        <div className="space-y-3">
          {replyingTo && (
            <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-2 rounded">
              <Reply className="h-4 w-4" />
              Replying to comment
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setReplyingTo(null)}
                className="p-0 h-auto text-blue-600"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
          
          <div className="flex gap-3">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src="/api/placeholder/32/32" alt="You" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-3">
              <div className="relative">
                <Input
                  placeholder="Add a comment... Use @ to mention team members"
                  value={newComment}
                  onChange={(e) => {
                    setNewComment(e.target.value)
                    setShowMentions(e.target.value.includes('@'))
                  }}
                  className="pr-24"
                />
                
                {showMentions && (
                  <div className="absolute top-full left-0 right-0 bg-white border rounded-md shadow-lg z-10 mt-1">
                    {teamMembers.map(member => (
                      <button
                        key={member.id}
                        className="w-full flex items-center gap-2 p-2 hover:bg-gray-50 text-left"
                        onClick={() => {
                          setNewComment(prev => prev.replace(/@\w*$/, `@${member.id} `))
                          setShowMentions(false)
                        }}
                      >
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{member.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {attachments.length > 0 && (
                <div className="space-y-2">
                  {attachments.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded text-sm">
                      <File className="h-4 w-4 text-gray-500" />
                      <span className="flex-1">{file.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAttachment(index)}
                        className="p-0 h-auto text-gray-500"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex items-center gap-2">
                <label htmlFor="file-upload">
                  <Button variant="ghost" size="sm" className="gap-1" asChild>
                    <span>
                      <Paperclip className="h-4 w-4" />
                      Attach
                    </span>
                  </Button>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileUpload}
                />
                
                <Button variant="ghost" size="sm" className="gap-1">
                  <Smile className="h-4 w-4" />
                  Emoji
                </Button>
                
                <Button variant="ghost" size="sm" className="gap-1">
                  <AtSign className="h-4 w-4" />
                  Mention
                </Button>
                
                <Button 
                  onClick={handleSubmitComment}
                  disabled={!newComment.trim()}
                  className="gap-1 ml-auto"
                >
                  <Send className="h-4 w-4" />
                  Comment
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Comments List */}
        <div className="space-y-6">
          {comments.map(comment => renderComment(comment))}
        </div>
        
        {comments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">No comments yet</p>
            <p className="text-sm">Start the conversation by adding the first comment.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default CommentSystem 