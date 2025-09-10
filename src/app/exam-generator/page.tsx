// This is a server component wrapper
import dynamic from 'next/dynamic';

// Import the client component with dynamic import and disable SSR
const ExamGeneratorClient = dynamic(
  () => import('./ExamGeneratorClient'),
  { ssr: false }
);

// Export metadata from server component
export const metadata = {
  title: 'Exam Generator',
  description: 'Generate exams with customized questions',
};

// Server component that renders the client component
export default function ExamGeneratorPage() {
  return <ExamGeneratorClient />;
}