import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, AlertTriangle, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

export function ProfileLoading() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex items-center space-x-3">
        <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
        <span className="text-gray-600">{t.settings.profile.loading}</span>
      </div>
    </div>
  );
}

export function ProfileAuthRequired() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-64">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <CardTitle className="text-lg">{t.settings.profile.authRequired}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">{t.settings.profile.authRequiredDesc}</p>
          <Link href="/login">
            <Button className="w-full bg-purple-600 hover:bg-purple-700">
              <LogIn className="w-4 h-4 mr-2" />
              {t.settings.profile.signIn}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

export function ProfileLoadError({ error, onRetry }: { error: string; onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-64">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <CardTitle className="text-lg">{t.settings.profile.errorLoading}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-red-600 text-sm">{error}</p>
          <Button onClick={onRetry} variant="outline" className="w-full">
            <Loader2 className="w-4 h-4 mr-2" />
            {t.settings.profile.tryAgain}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
