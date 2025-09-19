export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 items-center bg-green-50 px-12 py-10">
      {/* Circle Image */}
      <div className="flex justify-center mb-8 md:mb-0">
        <img
          src="/front.jpg"
          alt="About"
          width={250}
          height={250}
          className="rounded-full border-4 border-green-600 shadow-md"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-green-800 mb-6">About Us</h2>
        <p className="text-lg text-gray-800 leading-relaxed">
          The About page explains the purpose of this small website.  
          We keep the layout consistent but change details like image shape.  
          Circle images make the design more friendly and modern.  
        </p>
      </div>
    </section>
  );
}
