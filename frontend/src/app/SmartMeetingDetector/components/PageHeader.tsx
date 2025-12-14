import { Zap, Settings, Bell, RefreshCw } from 'lucide-react'

interface PageHeaderProps {
  isScanning: boolean
  onScan: () => void
}

export default function PageHeader({ isScanning, onScan }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl text-white">
            <Zap className="w-7 h-7" />
          </div>
          Smart Meeting Detector
        </h1>
        <p className="text-slate-500 mt-2">
          AI-powered detection of missing time entries from your calendar
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-lg transition-all">
          <Settings className="w-5 h-5" />
        </button>
        <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-lg transition-all">
          <Bell className="w-5 h-5" />
        </button>
        <button
          onClick={onScan}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
        >
          <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          {isScanning ? 'Scanning...' : 'Scan Calendar'}
        </button>
      </div>
    </div>
  )
}
