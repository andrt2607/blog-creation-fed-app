import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full mx-auto text-center px-6">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/" className="block">
            <Button className="w-full">
              Back to Home
            </Button>
          </Link>

          <Link href="/create" className="block">
            <Button
              variant="outline"
              className="w-full"
            >
              Create a Blog Post
            </Button>
          </Link>
        </div>

        <div className="mt-8">
          <p className="text-sm text-gray-500">
            If you think this is a mistake, please{' '}
            <a
              href="mailto:support@example.com"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
