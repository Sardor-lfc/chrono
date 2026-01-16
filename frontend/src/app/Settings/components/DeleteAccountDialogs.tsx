"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Loader2 } from 'lucide-react'
import { useSettings } from './SettingsProvider'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

const DeleteAccountDialogs: React.FC = () => {
  const { t } = useTranslation()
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
            <DialogTitle className="text-red-600">⚠️ {t.settings.deleteAccount.title}</DialogTitle>
            <DialogDescription className="space-y-2">
              <p>{t.settings.deleteAccount.confirmQuestion}</p>
              <div className="bg-red-50 p-3 rounded-lg text-sm">
                <p className="font-semibold text-red-800">{t.settings.deleteAccount.permanentlyWill}</p>
                <ul className="list-disc ml-4 mt-1 text-red-700">
                  <li>{t.settings.deleteAccount.deleteProfile}</li>
                  <li>{t.settings.deleteAccount.removeProjects}</li>
                  <li>{t.settings.deleteAccount.deleteTimeRecords}</li>
                  <li>{t.settings.deleteAccount.removeFromTeams}</li>
                </ul>
                <p className="font-semibold text-red-800 mt-2">{t.settings.deleteAccount.cannotUndo}</p>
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
              {t.settings.security.cancel}
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount} disabled={isDeleting}>
              {isDeleting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {isDeleting ? t.settings.deleteAccount.deletingAccount : t.settings.deleteAccount.yesDeleteAccount}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Countdown Dialog */}
      <Dialog open={showCountdown} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-red-600">🕐 {t.settings.deleteAccount.deletionInProgress}</DialogTitle>
            <DialogDescription className="text-center space-y-4">
              <p>{t.settings.deleteAccount.deletedIn}</p>
              <div className="flex items-center justify-center">
                <div className="text-6xl font-bold text-red-600 tabular-nums">
                  {countdown}
                </div>
                <div className="ml-2 text-lg text-gray-600">{t.settings.deleteAccount.seconds}</div>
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
                  <strong>{t.settings.deleteAccount.changedMind}</strong> {t.settings.deleteAccount.clickToStop}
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
              🛑 {t.settings.deleteAccount.stopDeleting}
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
              <p className="font-semibold text-lg">{t.settings.deleteAccount.deletingAccount}</p>
              <p className="text-sm text-gray-600">{t.settings.deleteAccount.pleaseWait}</p>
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
            <DialogTitle className="text-center text-green-600">✅ {t.settings.deleteAccount.deletionCancelled}</DialogTitle>
            <DialogDescription className="text-center space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-medium">{t.settings.deleteAccount.successfullyStopped}</p>
                <p className="text-green-700 text-sm mt-2">
                  {t.settings.deleteAccount.accountSafe}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setDeletionCancelled(false)}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {t.settings.deleteAccount.okGotIt}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default DeleteAccountDialogs 