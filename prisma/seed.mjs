import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import matter from "gray-matter";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";

const curriculumRoot = path.join(process.cwd(), "content", "curriculum");
const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

function listDirs(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function listMdFiles(dir) {
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && name !== "index.md")
    .sort();
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) {
    console.log("Skipping admin seed (ADMIN_EMAIL / ADMIN_PASSWORD not configured).");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email },
    update: { role: "admin", passwordHash },
    create: {
      name: "Curriculum Admin",
      email,
      passwordHash,
      role: "admin",
      theme: "light",
    },
  });
  console.log(`Seeded admin account: ${email}`);
}

async function seedCurriculum() {
  let itemCount = 0;
  for (const courseDirName of listDirs(curriculumRoot)) {
    const courseDir = path.join(curriculumRoot, courseDirName);
    const rawCourse = fs.readFileSync(path.join(courseDir, "index.md"), "utf8");
    const cMeta = matter(rawCourse).data;

    const course = await prisma.course.upsert({
      where: { slug: cMeta.slug },
      update: {
        title: cMeta.title,
        summary: cMeta.summary,
        icon: cMeta.icon ?? "code",
        difficulty: cMeta.difficulty ?? "beginner",
        estimatedMinutes: cMeta.estimatedMinutes ?? 60,
        order: cMeta.order,
        status: "published",
        markdown: rawCourse,
      },
      create: {
        slug: cMeta.slug,
        title: cMeta.title,
        summary: cMeta.summary,
        icon: cMeta.icon ?? "code",
        difficulty: cMeta.difficulty ?? "beginner",
        estimatedMinutes: cMeta.estimatedMinutes ?? 60,
        order: cMeta.order,
        status: "published",
        markdown: rawCourse,
      },
    });

    for (const blockDirName of listDirs(courseDir)) {
      const blockDir = path.join(courseDir, blockDirName);
      const bMeta = matter(fs.readFileSync(path.join(blockDir, "index.md"), "utf8")).data;

      const block = await prisma.block.upsert({
        where: { courseId_slug: { courseId: course.id, slug: bMeta.slug } },
        update: { title: bMeta.title, summary: bMeta.summary, type: bMeta.type, order: bMeta.order, status: "published" },
        create: { courseId: course.id, slug: bMeta.slug, title: bMeta.title, summary: bMeta.summary, type: bMeta.type, order: bMeta.order, status: "published" },
      });

      for (const fileName of listMdFiles(blockDir)) {
        const rawItem = fs.readFileSync(path.join(blockDir, fileName), "utf8");
        const iMeta = matter(rawItem).data;
        await prisma.curriculumItem.upsert({
          where: { blockId_slug: { blockId: block.id, slug: iMeta.slug } },
          update: {
            title: iMeta.title,
            type: iMeta.type ?? bMeta.type,
            order: iMeta.order,
            difficulty: iMeta.difficulty ?? "beginner",
            estimatedMinutes: iMeta.estimatedMinutes ?? 10,
            status: "published",
            markdown: rawItem,
          },
          create: {
            blockId: block.id,
            slug: iMeta.slug,
            title: iMeta.title,
            type: iMeta.type ?? bMeta.type,
            order: iMeta.order,
            difficulty: iMeta.difficulty ?? "beginner",
            estimatedMinutes: iMeta.estimatedMinutes ?? 10,
            status: "published",
            markdown: rawItem,
          },
        });
        itemCount += 1;
      }
    }
  }
  console.log(`Seeded ${itemCount} curriculum items from content/curriculum/.`);
}

await seedAdmin();
await seedCurriculum();
await prisma.$disconnect();
