export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 items-center bg-yellow-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-yellow-900 mb-6">Contact Us</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          On the Contact page, you can find ways to connect with us.  
          This page also follows the two-column design.  
          The image on the side is circular to keep the style consistent.  
        </p>
      </div>

      {/* Circle Image */}
      <div className="flex justify-center mt-8 md:mt-0">
        <img
          src="/front.jpg"
          alt="Contact"
          width={250}
          height={250}
          className="rounded-full border-4 border-yellow-600 shadow-lg"
        />
      </div>
    </div>
  );
}
