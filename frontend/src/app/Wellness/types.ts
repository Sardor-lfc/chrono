// the shapes come off the wellness endpoint so they live next to the api client. re-exported
// here just to keep the component imports short
export type {
  RiskLevel,
  FactorImpact,
  AlertType,
  RiskFactor,
  WellnessTrend,
  WellnessAlert,
  MemberWellness,
  TeamWellnessStats,
  TeamWellnessBoard,
  WorkLog,
  WorkLogInput,
} from '@/lib/api/wellness/wellnessApi'
