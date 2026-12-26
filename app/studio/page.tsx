import { StudioIndex } from '@/components/studio/studio-index';

export const metadata = {
  title: 'Studio',
  description:
    'Configure any UI Farm component from its props, preview it in dark and light, and copy the code with your values baked in.',
};

export default function StudioPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-6">
      <StudioIndex />
    </div>
  );
}
