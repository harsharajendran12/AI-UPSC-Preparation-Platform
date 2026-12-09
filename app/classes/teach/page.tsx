import type { Metadata } from 'next';
import { Breadcrumbs, Container, DemoNote } from '@/components/classes/primitives';
import { TeacherAvatar } from '@/components/classes/lesson-detail';
import { SessionPicker } from '@/components/classes/teach/session-picker';

export const metadata: Metadata = { title: 'Live AI teaching · AI Classes · Sutra' };

export default function TeachStartPage() {
  return (
    <Container className="space-y-6">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: 'Live AI teaching' }]} />
      <header className="flex animate-fade-up items-start gap-4">
        <TeacherAvatar size={52} />
        <div>
          <h1 className="font-display text-[30px] font-medium leading-tight tracking-[-.02em] md:text-[40px]">What would you like to learn live?</h1>
          <p className="mt-2 max-w-[600px] text-[14px] leading-relaxed text-muted">Choose a subject, chapter and topic. The AI teacher uses the same lesson as the prepared class, and your progress is shared between them.</p>
        </div>
      </header>
      <SessionPicker />
      <DemoNote>The AI teacher is simulated in this preview. It responds only from prepared lesson material and labels every response as simulated.</DemoNote>
    </Container>
  );
}
