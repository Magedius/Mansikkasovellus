import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("staff1234", 10);

  const staffUser = await prisma.user.upsert({
    where: { email: "henkilokunta@mansikkamaki.fi" },
    update: {},
    create: {
      name: "Henkilökunta",
      email: "henkilokunta@mansikkamaki.fi",
      passwordHash,
      role: "STAFF",
    },
  });

  console.log("Seeded staff user:", staffUser.email);

  const existingAnnouncement = await prisma.announcement.findFirst({
    where: { authorId: staffUser.id },
  });

  if (!existingAnnouncement) {
    await prisma.announcement.create({
      data: {
        title: "Tervetuloa Mansikkamäkeen! 🍓",
        content:
          "Hei kaikki perheet! Tervetuloa uuteen päiväkotiportaaliimme. " +
          "Täältä löydätte ajankohtaiset ilmoitukset ja tiedotteet päiväkodin arjesta. " +
          "Mukavaa kevään odotusta!",
        emoji: "🍓",
        authorId: staffUser.id,
      },
    });
    console.log("Seeded sample announcement");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
