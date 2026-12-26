import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { notFound } from 'next/navigation';

import { Studio } from '@/components/studio/studio';
import { components, getComponent } from '@/lib/registry';
import { controls } from '@/lib/studio/controls.generated';
import { samples } from '@/lib/studio/samples';

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getComponent(slug);
  if (!meta) return { title: 'Not found' };
  return {
    title: `${meta.name} Studio`,
    description: `Configure ${meta.name} from its props and copy the code with your values baked in.`,
  };
}

export default async function StudioComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getComponent(slug);
  if (!meta) notFound();

  const source = await readFile(
    path.join(/* turbopackIgnore: true */ process.cwd(), 'components', 'ui', `${meta.slug}.tsx`),
    'utf8',
  ).catch(() => '');

  return (
    <Studio
      slug={meta.slug}
      name={meta.name}
      source={source}
      controls={controls[meta.slug] ?? []}
      presets={meta.presets ?? {}}
      sample={samples[meta.slug] ?? {}}
      childrenLabel={meta.childrenLabel}
      exports={meta.exports}
    />
  );
}
