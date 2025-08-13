import { useEffect } from 'react';

export default function GoogleOAuthSuccess() {
  useEffect(() => {
    // Close popup and notify parent window
    if (window.opener) {
      window.opener.postMessage({ type: 'GOOGLE_OAUTH_SUCCESS' }, window.location.origin);
      window.close();
    } else {
      // If not a popup, redirect to Settings
      window.location.href = '/Settings?googleLinked=1';
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Google Account Linked Successfully!</h1>
        <p className="text-gray-600">This window will close automatically...</p>
      </div>
    </div>
  );
}
