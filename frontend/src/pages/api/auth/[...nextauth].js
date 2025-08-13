import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET || "your-secret-key-here-should-be-32-characters-long",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (credentials.password === "2fa-verified" && credentials.accessToken) {
            return {
              id: "temp",
              email: credentials.email,
              name: "User",
              accessToken: credentials.accessToken
            };
          }

          const res = await fetch(`http://localhost:8080/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            }),
          });

          const user = await res.json();

          if (res.ok) {
            if (user.requiresTwoFactor) {
              throw new Error(`2FA_REQUIRED:${user.email}`);
            } else if (user.accessToken) {
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                accessToken: user.accessToken,
                sessionId: user.sessionId
              };
            }
          }

          return null;
        } catch (error) {
          if (error.message.startsWith("2FA_REQUIRED:")) {
            throw error;
          }
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "openid email profile https://www.googleapis.com/auth/calendar.readonly",
          access_type: "offline",
          prompt: "consent",
          response_type: "code",
        },
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.sessionId = user.sessionId;
      }
      // Merge Google tokens into JWT without overwriting app tokens
      if (account && account.provider === "google") {
        const expiresInMs = account.expires_in ? account.expires_in * 1000 : undefined;
        if (account.access_token) {
          token.googleAccessToken = account.access_token;
          // Preserve existing app accessToken from credentials
          if (!token.accessToken) token.accessToken = account.access_token;
        }
        if (account.refresh_token) {
          token.googleRefreshToken = account.refresh_token;
          token.refreshToken = account.refresh_token;
        }
        if (account.expires_at || expiresInMs) {
          token.googleAccessTokenExpires = account.expires_at
            ? account.expires_at * 1000
            : Date.now() + (expiresInMs || 0);
          token.accessTokenExpires = token.googleAccessTokenExpires;
        }
        return token;
      }

      // Refresh Google access token if expiring/expired
      const needsRefresh = token.googleAccessToken && token.googleAccessTokenExpires && Date.now() > token.googleAccessTokenExpires - 60 * 1000;
      if (needsRefresh && token.googleRefreshToken) {
        const refreshed = await refreshGoogleAccessToken(token);
        token.googleAccessToken = refreshed.googleAccessToken || token.googleAccessToken;
        token.googleAccessTokenExpires = refreshed.googleAccessTokenExpires || token.googleAccessTokenExpires;
        token.accessToken = token.googleAccessToken;
        token.accessTokenExpires = token.googleAccessTokenExpires;
        token.refreshToken = token.googleRefreshToken;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.id = token.id;
      session.user.email = token.email;
      session.user.name = token.name;
      session.sessionId = token.sessionId;
      session.googleAccessToken = token.googleAccessToken;
      return session;
    },
    async redirect({ url, baseUrl }) {
      try {
        const u = new URL(url, baseUrl)
        const isGoogleCb = u.pathname.startsWith('/api/auth/callback/google')
        const next = u.searchParams.get('callbackUrl') || `${baseUrl}/Settings?showGoogleCalendar=1`
        if (isGoogleCb) return next
      } catch {}
      if (url.startsWith('/')) return `${baseUrl}${url}`
      try {
        const parsed = new URL(url)
        if (parsed.origin === baseUrl) return url
      } catch {}
      return `${baseUrl}/Settings`
    },
  },
};

export default NextAuth(authOptions); 

async function refreshGoogleAccessToken(token) {
  try {
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: token.googleRefreshToken,
    });
    const resp = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });
    const refreshed = await resp.json();
    if (!resp.ok) throw refreshed;
    return {
      googleAccessToken: refreshed.access_token,
      googleAccessTokenExpires: refreshed.expires_in
        ? Date.now() + refreshed.expires_in * 1000
        : undefined,
    };
  } catch (error) {
    return {};
  }
}