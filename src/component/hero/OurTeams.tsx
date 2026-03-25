export default function OurTeams(){
    
    return <>
    <section className="bg-gradient-to-r from-blue-200 to-indigo-300 py-16">
  <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
    
    <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        "Software Development Engineer"
      </h1>
      <p className="text-lg md:text-xl text-gray-700">
        — Oussama SAIDI
      </p>
      <a 
        href="#get-started" 
        className="mt-8 inline-block bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition"
      >
        Get Started
      </a>
    </div>

    <div className="md:w-1/2 flex justify-center md:justify-end">
      <img 
        src="https://source.unsplash.com/500x400/?technology,innovation" 
        alt="Hero Image" 
        className="rounded-xl shadow-lg"
      />
    </div>

  </div>
</section>
    </>
}