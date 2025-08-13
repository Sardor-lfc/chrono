import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const session = await getServerSession(req, res, authOptions);
      if (session) {
        // Store current session data before Google OAuth
        global.preservedSessions = global.preservedSessions || {};
        global.preservedSessions[session.user.email] = {
          accessToken: session.accessToken,
          sessionId: session.sessionId,
          user: session.user,
          preservedAt: Date.now()
        };
        res.status(200).json({ success: true });
      } else {
        res.status(401).json({ error: 'No session to preserve' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to preserve session' });
    }
  } else if (req.method === 'GET') {
    try {
      const { email } = req.query;
      const preserved = global.preservedSessions?.[email];
      res.status(200).json({ preserved: !!preserved, data: preserved });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get preserved session' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
