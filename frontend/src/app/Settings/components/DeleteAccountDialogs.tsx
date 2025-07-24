"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Loader2 } from 'lucide-react'
import { useSettings } from './SettingsProvider'

const DeleteAccountDialogs: React.FC = () => {
  const {
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    deleteError,
    setDeleteError,
    isDeleting,
    showCountdown,
    countdown,
    deletionCancelled,
    setDeletionCancelled,
    handleDeleteAccount,
    stopDeletion,
  } = useSettings()

  return (
    <>
      {/* Initial Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">⚠️ Delete Account</DialogTitle>
            <DialogDescription className="space-y-2">
              <p>Are you sure you want to permanently delete your account?</p>
              <div className="bg-red-50 p-3 rounded-lg text-sm">
                <p className="font-semibold text-red-800">This will permanently:</p>
                <ul className="list-disc ml-4 mt-1 text-red-700">
                  <li>Delete your user profile and personal data</li>
                  <li>Remove all your projects, tasks, and activities</li>
                  <li>Delete all time tracking records</li>
                  <li>Remove you from all team collaborations</li>
                </ul>
                <p className="font-semibold text-red-800 mt-2">This action cannot be undone!</p>
              </div>
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm font-medium">{deleteError}</p>
            </div>
          )}
          <DialogFooter className="space-x-2">
            <Button 
              variant="outline" 
              onClick={() => {
                setIsDeleteDialogOpen(false)
                setDeleteError(null)
              }}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount} disabled={isDeleting}>
              {isDeleting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {isDeleting ? 'Deleting Account...' : 'Yes, Delete My Account'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Countdown Dialog */}
      <Dialog open={showCountdown} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-red-600">🕐 Account Deletion in Progress</DialogTitle>
            <DialogDescription className="text-center space-y-4">
              <p>Your account will be permanently deleted in:</p>
              <div className="flex items-center justify-center">
                <div className="text-6xl font-bold text-red-600 tabular-nums">
                  {countdown}
                </div>
                <div className="ml-2 text-lg text-gray-600">seconds</div>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-red-600 h-3 rounded-full transition-all duration-1000 ease-linear"
                  style={{ width: `${((30 - countdown) / 30) * 100}%` }}
                ></div>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-amber-800 text-sm">
                  <strong>Changed your mind?</strong> Click the button below to stop the deletion process.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter className="flex justify-center">
            <Button 
              variant="outline" 
              onClick={stopDeletion}
              className="w-full bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
            >
              🛑 Stop Deleting Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Final deletion loading dialog */}
      <Dialog open={isDeleting && !showCountdown} onOpenChange={() => {}}>
        <DialogContent className="max-w-sm">
          <div className="text-center space-y-4 py-6">
            <Loader2 className="w-12 h-12 animate-spin text-red-600 mx-auto" />
            <div>
              <p className="font-semibold text-lg">Deleting Account...</p>
              <p className="text-sm text-gray-600">Please wait while we remove your data</p>
            </div>
          </div>
          {deleteError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-4">
              <p className="text-red-600 text-sm font-medium">{deleteError}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Deletion cancelled success dialog */}
      <Dialog open={deletionCancelled} onOpenChange={setDeletionCancelled}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-green-600">✅ Deletion Cancelled</DialogTitle>
            <DialogDescription className="text-center space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-medium">Account deletion successfully stopped!</p>
                <p className="text-green-700 text-sm mt-2">
                  Your account and all data are safe. The deletion process has been cancelled.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              onClick={() => setDeletionCancelled(false)}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              OK, Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default DeleteAccountDialogs 