export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-600">MyPortfolio</h1>
          <nav className="space-x-4 text-sm font-medium">
            <a href="#" className="hover:text-indigo-500">Home</a>
            <a href="#" className="hover:text-indigo-500">Projects</a>
            <a href="#" className="hover:text-indigo-500">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section (Pic 1) */}
      <section className="relative">
        <img
          src="pic.jpg"
          alt="Banner"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h2 className="text-4xl font-extrabold text-white drop-shadow">
            Welcome to My Creative Portfolio
          </h2>
        </div>
      </section>

      {/* About Section */}
      <main className="max-w-5xl mx-auto p-8">
        <h3 className="text-2xl font-bold mb-4 text-indigo-600">About Me</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          Hello! I’m a passionate web developer with a strong focus on creating clean, 
          responsive, and modern designs. My journey started with small coding projects, 
          but over the years I have built websites, apps, and full-stack applications 
          that solve real-world problems. I love working with JavaScript, Next.js, 
          and TailwindCSS to craft digital experiences that are both beautiful and functional.
        </p>

        {/* Project Section with Pic 2 */}
        <h3 className="text-2xl font-bold mb-4 text-indigo-600">Featured Project</h3>
        <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
          <img
            src="img.jpg"
            alt="Project Screenshot"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h4 className="text-lg font-semibold">E-Commerce Web App</h4>
            <p className="text-gray-700 mt-2 leading-relaxed">
              A modern e-commerce platform built with Next.js, Tailwind CSS, and Stripe 
              integration. The app provides a smooth shopping experience with features 
              like product browsing, secure checkout, and user dashboards. Designed with 
              mobile-first principles, this project highlights my ability to build 
              scalable, high-performance applications.
            </p>
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500">
              View Project
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto p-4 text-center text-sm text-gray-500">
          © 2025 MyPortfolio. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
