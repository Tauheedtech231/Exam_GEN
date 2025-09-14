'use client';

import dynamic from 'next/dynamic';

// Import the client component with dynamic import and disable SSR
// This is now in a client component, so using ssr: false is allowed
const ExamGeneratorClient = dynamic(
  () => import('./ExamGeneratorClient'),
  { ssr: false }
);

export default function ClientWrapper() {
  return <ExamGeneratorClient />;
}