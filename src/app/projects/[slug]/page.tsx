import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projectsData } from '@/data/projects';
import TicTacToe from '@/projects/tic-tac-toe/TicTacToe';

const projectComponents = {
  'tic-tac-toe': TicTacToe,
};

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = params;
  const project = projectsData[slug];

  if (!project) {
    notFound();
  }

  const ProjectComponent = projectComponents[slug as keyof typeof projectComponents];

  if (!ProjectComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Project Not Found</h1>
          <p className="text-gray-600 mb-4">The project component is not implemented yet.</p>
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute top-4 left-4 z-10">
        <Link 
          href="/" 
          className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md hover:bg-white transition-colors duration-200 text-gray-700 font-medium"
        >
          ← Back to Gallery
        </Link>
      </div>
      <ProjectComponent />
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({
    slug,
  }));
}