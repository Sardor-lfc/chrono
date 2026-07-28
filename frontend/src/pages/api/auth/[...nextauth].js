import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// no fallback, a secret sitting in the repo means anyone can forge a session
if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("NEXTAUTH_SECRET is not set");
}

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // let the backend check the code, never trust a token sent by the client
          if (credentials.twoFactorCode) {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify-2fa`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials.email,
                code: credentials.twoFactorCode,
                preAuthToken: credentials.preAuthToken,
              }),
            });

            const verified = await res.json();
            if (res.ok && verified.accessToken) {
              return {
                id: verified.id,
                email: verified.email,
                name: verified.name,
                accessToken: verified.accessToken,
                sessionId: verified.sessionId,
              };
            }
            return null;
          }

          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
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
              throw new Error(`2FA_REQUIRED:${user.email}:${user.preAuthToken}`);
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

      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.id = token.id;
      session.user.email = token.email;
      session.user.name = token.name;
      session.sessionId = token.sessionId;
      return session;
    },
    async redirect({ url, baseUrl }) {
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