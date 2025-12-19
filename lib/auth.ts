import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export type UserRole = "STUDENT" | "RESIDENT" | "STAFF";

interface TestUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  password: string;
}

const testUsers: TestUser[] = [
  {
    id: "1",
    email: "estudante@teste.com",
    name: "Estudante Teste",
    role: "STUDENT",
    password: "123456",
  },
  {
    id: "2",
    email: "residente@teste.com",
    name: "Residente Teste",
    role: "RESIDENT",
    password: "123456",
  },
  {
    id: "3",
    email: "staff@teste.com",
    name: "Staff Teste",
    role: "STAFF",
    password: "123456",
  },
];

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = testUsers.find(
          (u) =>
            u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.SESSION_SECRET,
};
