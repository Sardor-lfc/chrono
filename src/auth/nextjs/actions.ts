"use server"

import { z } from "zod"
import { redirect } from "next/navigation"
import { signInSchema, signUpSchema } from "./schemas"
import { db } from "@/drizzle/db"
import { OAuthProvider, UserTable } from "@/drizzle/schema"
import { eq } from "drizzle-orm"
import {
  comparePasswords,
  generateSalt,
  hashPassword,
} from "../core/passwordHasher"
import { cookies } from "next/headers"
import { createUserSession, removeUserFromSession } from "../core/session"
import { getOAuthClient } from "../core/oauth/base"

export async function signIn(unsafeData: z.infer<typeof signInSchema>) {
  const { success, data } = signInSchema.safeParse(unsafeData)

  if (!success) return "Unable to log you in"

  const user = await db.query.UserTable.findFirst({
    columns: { password: true, salt: true, id: true, email: true, role: true },
    where: eq(UserTable.email, data.email),
  })

  if (user == null || user.password == null || user.salt == null) {
    return "Unable to log you in"
  }

  const isCorrectPassword = await comparePasswords({
    hashedPassword: user.password,
    password: data.password,
    salt: user.salt,
  })

  if (!isCorrectPassword) return "Unable to log you in"

  await createUserSession(user, await cookies())

  redirect("/")
}

export async function signUp(unsafeData: z.infer<typeof signUpSchema>) {
  const parsed = signUpSchema.safeParse(unsafeData)
  
  if (!parsed.success) {
    console.error("Validation error details:", parsed.error.format());
    // Return more specific error message
    const errorMessage = Object.entries(parsed.error.format())
      .filter(([key]) => key !== '_errors')
      .map(([key, value]) => {
        // Type guard to handle potential string array or object with _errors
        if (Array.isArray(value)) {
          return `${key}: ${value.join(', ')}`;
        } else if (value && '_errors' in value) {
          return `${key}: ${value._errors.join(', ')}`;
        }
        return `${key}: Unknown error`;
      })
      .join('; ');
    
    return errorMessage || "Unable to create account due to validation error";
  }

  const data = parsed.data;
  
  const existingUser = await db.query.UserTable.findFirst({
    where: eq(UserTable.email, data.email),
  })

  if (existingUser != null) return "Account already exists for this email"

  try {
    const salt = generateSalt()
    const hashedPassword = await hashPassword(data.password, salt)

    const [user] = await db
      .insert(UserTable)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        salt,
      })
      .returning({ id: UserTable.id, role: UserTable.role })

    if (user == null) return "Unable to create account: No user returned"
    await createUserSession(user, await cookies())
  } catch (error) {
    console.error("Sign up error:", error);
    return `Unable to create account: ${error instanceof Error ? error.message : 'Unknown error'}`;
  }

  redirect("/")
}

export async function logOut() {
  await removeUserFromSession(await cookies())
  redirect("/")
}

export async function oAuthSignIn(provider: OAuthProvider) {
  const oAuthClient = getOAuthClient(provider)
  redirect(oAuthClient.createAuthUrl(await cookies()))
}