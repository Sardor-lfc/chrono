import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";
import { getToken } from "next-auth/jwt";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { googleAccessToken, googleRefreshToken, expiresIn } = req.body;
    
    if (!googleAccessToken) {
      return res.status(400).json({ error: 'Missing Google access token' });
    }

    // Store Google tokens in a way that can be retrieved later
    // For now, we'll use a simple approach - in production you'd store this in a database
    global.googleTokens = global.googleTokens || {};
    global.googleTokens[session.user.email] = {
      googleAccessToken,
      googleRefreshToken,
      googleAccessTokenExpires: expiresIn ? Date.now() + (expiresIn * 1000) : undefined,
      linkedAt: Date.now()
    };

    res.status(200).json({ success: true, message: 'Google account linked successfully' });
  } catch (error) {
    console.error('Error linking Google account:', error);
    res.status(500).json({ error: 'Failed to link Google account' });
  }
}
