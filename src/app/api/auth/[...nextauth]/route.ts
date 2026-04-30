import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "your@email.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log("👉 [NextAuth] Authorize called with:", credentials?.email);
        if (!credentials?.email || !credentials?.password) {
          console.log("👉 [NextAuth] Error: Missing email or password");
          throw new Error("請輸入信箱與密碼")
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user || !user.password) {
          console.log("👉 [NextAuth] Error: User not found or no password");
          throw new Error("找不到該使用者或密碼錯誤")
        }

        const isValid = await bcrypt.compare(credentials.password, user.password)

        if (!isValid) {
          console.log("👉 [NextAuth] Error: Invalid password");
          throw new Error("密碼錯誤")
        }

        console.log("👉 [NextAuth] Login successful for:", user.email);
        return { id: user.id, name: user.name, email: user.email }
      }
    })
  ],
  session: {
    strategy: "jwt" as const,
  },
  callbacks: {
    async session({ session, token }: any) {
      if (session.user && token.sub) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token, user }: any) {
      if (user) {
        token.sub = user.id
      }
      return token
    }
  },
  pages: {
    signIn: "/login",
  },
  debug: true,
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET || "your_secret_key_here",
};

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
