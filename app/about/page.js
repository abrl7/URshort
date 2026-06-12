export default function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold mb-6">
          About URL Shortener
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          URL Shortener is a fast and reliable tool that converts long URLs into
          short, shareable links.
        </p>

        <p className="text-lg text-gray-600 mb-4">
          Our goal is to simplify link sharing while providing a clean and
          user-friendly experience.
        </p>

        <p className="text-lg text-gray-600">
          Built with Next.js and MongoDB, this project demonstrates modern web
          development practices and efficient URL management.
        </p>
      </div>
    </section>
  );
}