import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Debug environment variables
console.log("Environment check in auth route:", {
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET ? "SET" : "NOT SET",
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || "NOT SET",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ? "SET" : "NOT SET",
  NODE_ENV: process.env.NODE_ENV
});

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log("=== AUTH ATTEMPT ===");
        console.log("Received credentials:", { 
          username: credentials?.username, 
          password: credentials?.password ? "***" : "missing"
        });
        console.log("Expected credentials:", {
          username: process.env.ADMIN_USERNAME,
          password: process.env.ADMIN_PASSWORD ? "***" : "missing"
        });
        console.log("Environment variables loaded:", {
          ADMIN_USERNAME: process.env.ADMIN_USERNAME,
          ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ? "***" : "missing"
        });
        
        if (
          credentials?.username === process.env.ADMIN_USERNAME &&
          credentials?.password === process.env.ADMIN_PASSWORD
        ) {
          console.log("✅ AUTH SUCCESSFUL for admin");
          return { id: "admin", name: "Admin", role: "admin" };
        }
        
        console.log("❌ AUTH FAILED - credentials don't match");
        console.log("Username match:", credentials?.username === process.env.ADMIN_USERNAME);
        console.log("Password match:", credentials?.password === process.env.ADMIN_PASSWORD);
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/admin-login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.isAdmin = user.role === "admin";
      }
      return token;
    },
    async session({ session, token }) {
      session.isAdmin = Boolean(token.isAdmin);
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
