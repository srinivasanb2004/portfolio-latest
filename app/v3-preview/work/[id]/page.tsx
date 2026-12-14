import { notFound } from 'next/navigation';
import { projectStories } from '@/lib/portfolio';
import CaseContent from './CaseContent';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projectStories.map(({ id }) => ({ id }));
}

async function getStory(params: Props['params']) {
  const { id } = await params;
  const story = projectStories.find(item => item.id === id);
  if (!story) notFound();
  return story;
}

export async function generateMetadata({ params }: Props) {
  const story = await getStory(params);
  return { title: story.name, description: story.summary };
}

export default async function CaseStudy({ params }: Props) {
  const story = await getStory(params);
  return <CaseContent story={story} />;
}
