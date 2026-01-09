// hook for milestone CRUD operations
import { useState, useEffect, useCallback } from 'react'
import type { Milestone, CreateMilestoneRequest } from '@/types/milestone'
import {
  fetchMilestonesByProject,
  createMilestone,
  updateMilestone,
  deleteMilestone,
  completeMilestone,
  reopenMilestone,
} from '@/lib/api/milestones/milestonesApi'
import { Project } from '../../types'

const defaultForm: CreateMilestoneRequest = {
  projectId: 0,
  title: '',
  description: '',
  dueDate: '',
}

export function useMilestones(projects: Project[]) {
  const [milestones, setMilestones] = useState<Record<string, Milestone[]>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const [formData, setFormData] = useState<CreateMilestoneRequest>(defaultForm)
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(null)
  const [deletingMilestone, setDeletingMilestone] = useState<Milestone | null>(null)

  const load = useCallback(async () => {
    if (projects.length === 0) return

    setLoading(true)
    setError(null)

    try {
      const results: Record<string, Milestone[]> = {}
      await Promise.all(
        projects.map(async (p) => {
          const data = await fetchMilestonesByProject(parseInt(p.id))
          results[p.id] = data
        })
      )
      setMilestones(results)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [projects])

  useEffect(() => {
    load()
  }, [load])

  const openAdd = (projectId: string) => {
    setFormData({ ...defaultForm, projectId: parseInt(projectId) })
    setIsAddOpen(true)
  }

  const openEdit = (milestone: Milestone) => {
    setEditingMilestone(milestone)
    setFormData({
      projectId: milestone.projectId,
      title: milestone.title,
      description: milestone.description || '',
      dueDate: milestone.dueDate,
    })
    setIsEditOpen(true)
  }

  const openDelete = (milestone: Milestone) => {
    setDeletingMilestone(milestone)
    setIsDeleteOpen(true)
  }

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.dueDate) return

    try {
      await createMilestone(formData)
      setIsAddOpen(false)
      setFormData(defaultForm)
      load()
    } catch (err) {
      console.error('Failed to create:', err)
    }
  }

  const update = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingMilestone || !formData.title.trim()) return

    try {
      await updateMilestone(editingMilestone.id, {
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate,
      })
      setIsEditOpen(false)
      setEditingMilestone(null)
      setFormData(defaultForm)
      load()
    } catch (err) {
      console.error('Failed to update:', err)
    }
  }

  const remove = async () => {
    if (!deletingMilestone) return

    try {
      await deleteMilestone(deletingMilestone.id)
      setIsDeleteOpen(false)
      setDeletingMilestone(null)
      load()
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  const complete = async (m: Milestone) => {
    try {
      await completeMilestone(m.id)
      load()
    } catch (err) {
      console.error('Failed to complete:', err)
    }
  }

  const reopen = async (m: Milestone) => {
    try {
      await reopenMilestone(m.id)
      load()
    } catch (err) {
      console.error('Failed to reopen:', err)
    }
  }

  return {
    milestones,
    loading,
    error,
    reload: load,

    formData,
    setFormData,
    editingMilestone,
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
  }
}
