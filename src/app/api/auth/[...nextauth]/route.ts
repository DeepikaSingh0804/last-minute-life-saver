import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        name: { label: "Name", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Simulating the exact authentication flow requested
        // Validating email structure and length of password
        if (!/\S+@\S+\.\S+/.test(credentials.email) || credentials.password.length < 6) {
          return null;
        }

        const email = credentials.email;
        const name = credentials.name || email.split("@")[0];
        const normalizedName = name.charAt(0).toUpperCase() + name.slice(1);

        return {
          id: email,
          email: email,
          name: normalizedName,
        };
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (token?.user) {
        session.user = token.user;
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "last-minute-life-saver-secret-12345",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
