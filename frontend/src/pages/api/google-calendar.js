import { google } from "googleapis";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";

export default async function handler(req, res) {
  try {
    const session = await getServerSession(req, res, authOptions);
    const startedAt = new Date().toISOString();
    console.log('[google-calendar] start', {
      startedAt,
      hasSession: !!session,
      sessionEmail: session?.user?.email,
      sessionHasGoogleToken: !!session?.googleAccessToken,
      hasAuthHeader: !!req.headers['authorization']
    });

    // Prefer server session for Google access token
    const authHeader = req.headers['authorization']
    const bearer = typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : null
    let googleAccessToken = session?.googleAccessToken || bearer;
    console.log('[google-calendar] token resolution', {
      source: session?.googleAccessToken ? 'session' : (bearer ? 'authorization_header' : 'none'),
      tokenPreview: googleAccessToken ? `${googleAccessToken.substring(0, 10)}...` : null
    });
    
    if (!googleAccessToken) {
      return res.status(401).json({ error: "Missing Google access token. Please sign in with Google." });
    }

    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: googleAccessToken });

    const calendar = google.calendar({ version: "v3", auth });

    const now = Date.now();
    const timeMin = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();
    const timeMax = new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString();
    const events = await calendar.events.list({
      calendarId: "primary",
      timeMin,
      timeMax,
      maxResults: 50,
      singleEvents: true,
      orderBy: "startTime",
    });
    console.log('[google-calendar] success', { count: events?.data?.items?.length || 0 });
    res.status(200).json(events.data.items);
  } catch (e) {
    const message = e?.response?.data?.error?.message || e?.message || "Failed to load Google Calendar events";
    const status = e?.response?.status || 500;
    console.error('[google-calendar] error', { status, message, details: e?.response?.data || null });
    res.status(status).json({ error: message });
  }
}
