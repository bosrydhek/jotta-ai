'use server';

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

async function getUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error('Unauthorized');
  return session.user.id;
}

export async function createJotta(data: { name: string; sourceUrl: string; destinationFolder: string; schedule: string }) {
  const userId = await getUserId();
  return prisma.jotta.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function listJottas(status?: string, sortBy?: string, sortOrder?: string) {
  const userId = await getUserId();
  const where = status ? { userId, status } : { userId };
  
  let orderBy: any = { createdAt: 'desc' };
  
  if (sortBy) {
    const order = sortOrder === 'asc' ? 'asc' : 'desc';
    if (sortBy === 'name') orderBy = { name: order };
    else if (sortBy === 'status') orderBy = { status: order };
    else if (sortBy === 'createdAt') orderBy = { createdAt: order };
  }

  return prisma.jotta.findMany({
    where,
    include: { tags: true },
    orderBy,
  });
}

export async function updateJottaStatus(jottaName: string, status: string) {
  const userId = await getUserId();
  const jottas = await prisma.jotta.findMany({
    where: { userId, name: { equals: jottaName, mode: 'insensitive' } },
  });
  if (jottas.length === 0) throw new Error(`Jotta '${jottaName}' not found.`);
  
  return prisma.jotta.update({
    where: { id: jottas[0].id },
    data: { status },
  });
}

export async function createTag(data: { name: string; color: string }) {
  const userId = await getUserId();
  return prisma.tag.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function deleteTag(tagName: string) {
  const userId = await getUserId();
  const tags = await prisma.tag.findMany({
    where: { userId, name: { equals: tagName, mode: 'insensitive' } },
  });
  if (tags.length === 0) throw new Error(`Tag '${tagName}' not found.`);

  await prisma.tag.delete({
    where: { id: tags[0].id },
  });
  return { success: true, message: `Tag '${tagName}' deleted.` };
}

export async function removeTagFromJotta(jottaName: string, tagName: string) {
  const userId = await getUserId();
  
  const jottas = await prisma.jotta.findMany({
    where: { userId, name: { equals: jottaName, mode: 'insensitive' } },
  });
  if (jottas.length === 0) throw new Error(`Jotta '${jottaName}' not found.`);
  
  const tags = await prisma.tag.findMany({
    where: { userId, name: { equals: tagName, mode: 'insensitive' } },
  });
  if (tags.length === 0) throw new Error(`Tag '${tagName}' not found.`);

  return prisma.jotta.update({
    where: { id: jottas[0].id },
    data: {
      tags: {
        disconnect: { id: tags[0].id },
      },
    },
    include: { tags: true },
  });
}

export async function tagJotta(jottaName: string, tagName: string) {
  const userId = await getUserId();
  
  const jottas = await prisma.jotta.findMany({
    where: { userId, name: { equals: jottaName, mode: 'insensitive' } },
  });
  if (jottas.length === 0) throw new Error(`Jotta '${jottaName}' not found.`);
  
  const tags = await prisma.tag.findMany({
    where: { userId, name: { equals: tagName, mode: 'insensitive' } },
  });
  if (tags.length === 0) throw new Error(`Tag '${tagName}' not found.`);

  return prisma.jotta.update({
    where: { id: jottas[0].id },
    data: {
      tags: {
        connect: { id: tags[0].id },
      },
    },
    include: { tags: true },
  });
}

export async function getSettings() {
  const userId = await getUserId();
  let settings = await prisma.settings.findUnique({ where: { userId } });
  if (!settings) {
    settings = await prisma.settings.create({ data: { userId } });
  }
  return settings;
}

export async function updateSettings(data: { notificationEmail?: string; defaultDriveFolder?: string; backupSchedule?: string; emailNotificationsEnabled?: boolean }) {
  const userId = await getUserId();
  return prisma.settings.upsert({
    where: { userId },
    update: data,
    create: {
      userId,
      ...data,
    },
  });
}

async function sendEmailNotification(email: string, subject: string, body: string) {
  // Mock email sending function
  console.log(`[EMAIL SENT to ${email}] Subject: ${subject} | Body: ${body}`);
}

export async function runJotta(jottaName: string) {
  const userId = await getUserId();
  
  const jottas = await prisma.jotta.findMany({
    where: { userId, name: { equals: jottaName, mode: 'insensitive' } },
  });
  if (jottas.length === 0) throw new Error(`Jotta '${jottaName}' not found.`);
  
  const jotta = jottas[0];
  
  // Simulate a run
  const isSuccess = Math.random() > 0.2; // 80% success rate
  const status = isSuccess ? 'success' : 'failed';
  const errorMessage = isSuccess ? null : 'Simulated scraping error: Timeout while waiting for page to load.';
  const itemsScraped = isSuccess ? Math.floor(Math.random() * 50) + 1 : 0;
  
  const run = await prisma.jottaRun.create({
    data: {
      jottaId: jotta.id,
      status,
      log: isSuccess ? 'Scraping completed successfully.' : 'Scraping failed.',
      errorMessage,
      itemsScraped,
      completedAt: new Date(),
    }
  });

  // Check settings for email notification
  const settings = await prisma.settings.findUnique({ where: { userId } });
  if (settings?.emailNotificationsEnabled && settings.notificationEmail) {
    const subject = `Jotta Run ${status === 'success' ? 'Completed' : 'Failed'}: ${jotta.name}`;
    const body = `Your Jotta '${jotta.name}' has finished running with status: ${status}. ${isSuccess ? `Items scraped: ${itemsScraped}.` : `Error: ${errorMessage}`}`;
    await sendEmailNotification(settings.notificationEmail, subject, body);
  }

  return { success: true, run, emailSent: !!(settings?.emailNotificationsEnabled && settings.notificationEmail) };
}

export async function factoryReset() {
  const userId = await getUserId();
  await prisma.$transaction([
    prisma.jotta.deleteMany({ where: { userId } }),
    prisma.tag.deleteMany({ where: { userId } }),
    prisma.settings.deleteMany({ where: { userId } }),
  ]);
  return { success: true };
}

export async function getJottaRunHistory(jottaName: string) {
  const userId = await getUserId();
  const jottas = await prisma.jotta.findMany({
    where: { userId, name: { equals: jottaName, mode: 'insensitive' } },
    include: {
      runs: {
        orderBy: { startedAt: 'desc' },
        take: 10,
      }
    }
  });
  
  if (jottas.length === 0) throw new Error(`Jotta '${jottaName}' not found.`);
  
  return {
    jotta: {
      name: jottas[0].name,
      status: jottas[0].status,
      schedule: jottas[0].schedule,
      sourceUrl: jottas[0].sourceUrl,
      destinationFolder: jottas[0].destinationFolder,
    },
    runs: jottas[0].runs
  };
}
