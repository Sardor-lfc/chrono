'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useTheme } from '@/contexts/ThemeContext';
import { useSession } from 'next-auth/react';
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import TaskBreakdown from './components/TaskBreakdown';
import { AttachmentsSection } from '@/components/attachments';

function PlanningContent({ projectId }: { projectId: number }) {
  const router = useRouter();
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => router.push('/Projects')}
          className="mb-3 sm:mb-4 text-sm"
          style={{ color: themeColors.secondary }}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.projects.buttons.backToProjects}
        </Button>

        <TaskBreakdown projectId={projectId} />

        <div className="mt-4 sm:mt-6">
          <AttachmentsSection
            projectId={projectId}
            title={t.projects.planning.projectAttachments}
            collapsible={true}
            defaultExpanded={false}
          />
        </div>
      </div>
    </div>
  );
}

function InvalidProjectContent() {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  return (
    <div className="p-6" style={{ backgroundColor: themeColors.background }}>
      <p style={{ color: themeColors.secondary }}>{t.projects.invalidProjectId}</p>
    </div>
  );
}

export default function ProjectPlanningPage() {
  const params = useParams();
  const { data: session } = useSession();
  const projectId = params?.projectId ? Number(params.projectId) : NaN;

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        {!projectId || isNaN(projectId) ? (
          <InvalidProjectContent />
        ) : (
          <PlanningContent projectId={projectId} />
        )}
      </TranslationProvider>
    </ProtectedRoute>
  );
}
