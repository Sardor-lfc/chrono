// milestones tab with CRUD for project deadlines
'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Project } from '../types'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import {
  useMilestones,
  MilestoneProjectCard,
  MilestoneFormDialog,
  MilestoneDeleteDialog,
} from './milestones'

interface Props {
  projects: Project[]
}

export default function MilestonesTab({ projects }: Props) {
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const {
    milestones,
    loading,
    error,
    reload,
    formData,
    setFormData,
    deletingMilestone,
    isAddOpen,
    isEditOpen,
    isDeleteOpen,
    setIsAddOpen,
    setIsEditOpen,
    setIsDeleteOpen,
    openAdd,
    openEdit,
    openDelete,
    create,
    update,
    remove,
    complete,
    reopen,
  } = useMilestones(projects)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">{error}</p>
        <Button onClick={reload} className="mt-4">Retry</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: textColor }}>
        Project Milestones
      </h2>

      {projects.map((project) => (
        <MilestoneProjectCard
          key={project.id}
          project={project}
          milestones={milestones[project.id] || []}
          themeColors={themeColors}
          textColor={textColor}
          subtextColor={subtextColor}
          onAdd={() => openAdd(project.id)}
          onComplete={complete}
          onReopen={reopen}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      ))}

      <MilestoneFormDialog
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        title="Add Milestone"
        formData={formData}
        onChange={setFormData}
        onSubmit={create}
        submitLabel="Create Milestone"
        primaryColor={themeColors.primary}
      />

      <MilestoneFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        title="Edit Milestone"
        formData={formData}
        onChange={setFormData}
        onSubmit={update}
        submitLabel="Save Changes"
        primaryColor={themeColors.primary}
      />

      <MilestoneDeleteDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        milestone={deletingMilestone}
        onConfirm={remove}
      />
    </div>
  )
}
