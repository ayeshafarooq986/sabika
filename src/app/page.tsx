export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 items-center bg-gray-100 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">Home Page</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          Welcome to the Home page of this Next.js project.  
          Here you can see how text and image are displayed side by side.  
          The image is styled as a neat circle for a modern design.  
        </p>
      </div>

      {/* Circle Image */}
      <div className="flex justify-center">
        <img
          src="/front.jpg"
          alt="Home"
          width={250}
          height={250}
          className="rounded-full border-4 border-indigo-400 shadow-lg"
        />
      </div>
    </main>
  );
}
