import prisma from '@/lib/prisma';
import LandingClient from '@/components/LandingClient';

export const dynamic = 'force-dynamic';

async function getSiteData() {
  const [contentRows, categories, brands] = await Promise.all([
    prisma.siteContent.findMany(),
    prisma.category.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
    prisma.brand.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
  ]);

  const content: Record<string, string> = {};
  contentRows.forEach((row) => {
    content[row.key] = row.value;
  });

  return { content, categories, brands };
}

export default async function HomePage() {
  const { content, categories, brands } = await getSiteData();
  return <LandingClient content={content} categories={categories} brands={brands} />;
}
