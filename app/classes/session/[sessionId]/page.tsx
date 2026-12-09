import type { Metadata } from 'next';
import { SessionSummaryView } from '@/components/classes/session-summary';

export const metadata: Metadata = { title: 'Session summary · AI Classes · Sutra' };

// Sessions live in the browser for now, so this page renders on the client from local progress.
export default async function SessionPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params;
  return <SessionSummaryView sessionId={sessionId} />;
}
