import path from "node:path";
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { hash } from "bcryptjs";

const envUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const url =
  envUrl.startsWith("file:./") || envUrl.startsWith("file:.")
    ? `file:${path.join(process.cwd(), envUrl.replace(/^file:\.?\/*/, ""))}`
    : envUrl;
const adapter = new PrismaLibSql({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "admin@example.com";
  const plainPassword = "Admin123!";
  const hashedPassword = await hash(plainPassword, 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Hesap zaten mevcut:", email);
    return;
  }

  await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name: "Admin Kullanıcı",
      role: "ADMIN",
    },
  });

  console.log("Hesap oluşturuldu.");
  console.log("  Email:", email);
  console.log("  Şifre:", plainPassword);
  console.log("  Rol: ADMIN");
  console.log("\nGiriş için: /auth/sign-in");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
