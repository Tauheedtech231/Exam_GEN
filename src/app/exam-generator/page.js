// This is a server component wrapper
import ClientWrapper from './ClientWrapper';

// Export metadata from server component
export const metadata = {
  title: 'Exam Generator',
  description: 'Generate exams with customized questions',
};

// Server component that renders the client component wrapper
export default function ExamGeneratorPage() {
  return <ClientWrapper />;
}