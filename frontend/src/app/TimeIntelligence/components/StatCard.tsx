interface StatCardProps {
  icon: any
  label: string
  value: string | number
  sub?: string
  themeColors: any
}

export function StatCard({ icon: Icon, label, value, sub, themeColors }: StatCardProps) {
  return (
    <div className="rounded-xl p-3 sm:p-4" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: themeColors.primary + '15' }}>
          <Icon className="w-4 h-4" style={{ color: themeColors.primary }} />
        </div>
        <span className="text-xs" style={{ color: themeColors.secondary }}>{label}</span>
      </div>
      <p className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.primary }}>{value}</p>
      {sub && <p className="text-[11px] mt-0.5" style={{ color: themeColors.secondary + 'aa' }}>{sub}</p>}
    </div>
  )
}
