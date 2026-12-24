import { createHash, timingSafeEqual } from 'node:crypto';
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Credentials sign-in is only for explicitly configured local demos.
        if (process.env.NODE_ENV !== 'development' || process.env.ZAPBOARD_LOCAL_DEMO !== 'true') return null;
        const email = process.env.ZAPBOARD_DEMO_EMAIL?.trim();
        const password = process.env.ZAPBOARD_DEMO_PASSWORD;
        if (!email || !password || password.length < 16 || credentials?.email !== email || !credentials?.password) return null;
        const digest = (value: string) => createHash('sha256').update(value).digest();
        if (!timingSafeEqual(digest(credentials.password), digest(password))) return null;
        return { id: "local-demo", name: "Local Demo", email };
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub as string;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };