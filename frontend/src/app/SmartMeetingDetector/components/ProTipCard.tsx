import { Zap } from 'lucide-react'

export default function ProTipCard() {
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5" />
        <h3 className="font-semibold">Pro Tip</h3>
      </div>
      <p className="text-sm text-indigo-100 mb-4">
        The AI learns from your patterns. The more entries you confirm, the better suggestions become!
      </p>
      <div className="flex items-center gap-2 text-sm">
        <div className="flex -space-x-2">
          <div className="w-6 h-6 bg-white/20 rounded-full" />
          <div className="w-6 h-6 bg-white/30 rounded-full" />
          <div className="w-6 h-6 bg-white/40 rounded-full" />
        </div>
        <span className="text-indigo-200">127 entries auto-matched this month</span>
      </div>
    </div>
  )
}
