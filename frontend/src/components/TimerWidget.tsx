'use client'

import { useEffect, useState } from 'react'
import { Play, Square, Trash2, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { useTimer, formatElapsed } from '@/contexts/TimerContext'
import { useTheme } from '@/contexts/ThemeContext'
import { fetchProjects } from '@/lib/api/projects/projectsApi'
import { IdleDialog } from '@/components/IdleDialog'

const IDLE_OPTIONS = [0, 5, 10, 15, 30]

export function TimerWidget() {
  const { timer, elapsed, loading, start, stop, discard, update, idleMinutes, setIdleMinutes } = useTimer()
  const { themeColors } = useTheme()
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState('')
  const [projectName, setProjectName] = useState('')
  const [billable, setBillable] = useState(false)
  const [projects, setProjects] = useState<string[]>([])

  useEffect(() => {
    if (!open || timer || projects.length > 0) return
    fetchProjects()
      .then(list => setProjects(list.map(p => p.name).filter(Boolean)))
      .catch(() => setProjects([]))
  }, [open, timer, projects.length])

  const handleStart = async () => {
    const label = category.trim()
    if (!label) return
    await start({
      category: label,
      projectName: projectName || undefined,
      billable,
    })
    setOpen(false)
    setCategory('')
  }

  const handleStop = async () => {
    await stop()
    setOpen(false)
  }

  const handleDiscard = async () => {
    await discard()
    setOpen(false)
  }

  const running = !!timer

  const idleSetting = (
    <label className="flex items-center justify-between gap-2 border-t pt-3 text-xs opacity-80">
      Ask about idle time after
      <select
        className="h-7 rounded-md border border-input bg-transparent px-2 text-xs"
        value={idleMinutes}
        onChange={e => setIdleMinutes(Number(e.target.value))}
      >
        {IDLE_OPTIONS.map(m => (
          <option key={m} value={m}>{m === 0 ? 'Never' : `${m} min`}</option>
        ))}
      </select>
    </label>
  )

  return (
    <>
      <IdleDialog />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 px-2 sm:px-3"
            style={running ? { color: themeColors.primary } : { color: themeColors.secondary }}
          >
            {running ? <Timer className="h-4 w-4 animate-pulse" /> : <Play className="h-4 w-4" />}
            <span className="font-mono text-sm tabular-nums">
              {running ? formatElapsed(elapsed) : '00:00'}
            </span>
            {running && timer?.billable && (
              <span className="hidden sm:inline text-[10px] font-semibold uppercase opacity-70">bill</span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-80 p-4" align="end">
          {running ? (
            <div className="space-y-3">
              <div>
                <div className="text-xs uppercase tracking-wide opacity-60">Currently tracking</div>
                <div className="text-lg font-semibold">{timer?.category}</div>
                {timer?.projectName && (
                  <div className="text-sm opacity-70">{timer.projectName}</div>
                )}
              </div>

              <div className="font-mono text-3xl tabular-nums" style={{ color: themeColors.primary }}>
                {formatElapsed(elapsed)}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">
                  Billable{timer?.billable && timer.rate ? ` at ${timer.rate}/h` : ''}
                </span>
                <Switch
                  checked={!!timer?.billable}
                  disabled={loading}
                  onCheckedChange={value => update({ billable: value })}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleStop} disabled={loading} className="flex-1 gap-2">
                  <Square className="h-4 w-4" />
                  Stop and log
                </Button>
                <Button onClick={handleDiscard} disabled={loading} variant="outline" size="icon" title="Discard">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {idleSetting}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-sm font-medium">Start tracking</div>

              <Input
                autoFocus
                placeholder="What are you working on?"
                value={category}
                onChange={e => setCategory(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStart()}
              />

              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                value={projectName}
                onChange={e => {
                  const next = e.target.value
                  setProjectName(next)
                  // most people tracking against a project mean to bill it
                  if (next) setBillable(true)
                }}
              >
                <option value="">No project</option>
                {projects.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>

              <div className="flex items-center justify-between">
                <span className="text-sm">Billable</span>
                <Switch checked={billable} onCheckedChange={setBillable} />
              </div>

              <Button onClick={handleStart} disabled={loading || !category.trim()} className="w-full gap-2">
                <Play className="h-4 w-4" />
                Start
              </Button>

              {idleSetting}
            </div>
          )}
        </PopoverContent>
      </Popover>
    </>
  )
}
