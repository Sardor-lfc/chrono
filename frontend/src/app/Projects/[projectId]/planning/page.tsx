'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useTheme } from '@/contexts/ThemeContext';
import TaskBreakdown from './components/TaskBreakdown';
import { AttachmentsSection } from '@/components/attachments';

// Project Planning page - task breakdown with hierarchy and dependencies
export default function ProjectPlanningPage() {
  const params = useParams();
  const router = useRouter();
  const { themeColors } = useTheme();

  const projectId = params?.projectId ? Number(params.projectId) : NaN;

  if (!projectId || isNaN(projectId)) {
    return (
      <div className="p-6" style={{ backgroundColor: themeColors.background }}>
        <p style={{ color: themeColors.secondary }}>Invalid project ID</p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="max-w-7xl mx-auto">
          {/* Back button */}
          <Button
            variant="ghost"
            onClick={() => router.push('/Projects')}
            className="mb-4"
            style={{ color: themeColors.secondary }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>

          {/* Task breakdown component */}
          <TaskBreakdown projectId={projectId} />

          {/* Project attachments section */}
          <div className="mt-6">
            <AttachmentsSection
              projectId={projectId}
              title="Project Attachments"
              collapsible={true}
              defaultExpanded={false}
            />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
