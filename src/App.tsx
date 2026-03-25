import './App.css'
import InfoCard from './component/card/InfoCard'
import NormalFooter from './component/footer/NormalFooter'
import NavBar from './component/headers/NavBar'
import OurTeams from './component/hero/OurTeams'
import SearchHero from './component/hero/SearchHero'
import Subscribe from './component/hero/Subscribe'

function App() {

  return (
    <>
      <NavBar />
      <main className="min-h-screen">

        <OurTeams/>
        <SearchHero />
        <section className="max-w-7xl mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTools.map((tool, index) => (
        <InfoCard
          key={index}
          {...tool}
          onClick={() => console.log(tool.title)}
        />
      ))}
          </div>
        </section>
        <Subscribe />
      </main>

      <NormalFooter />

      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-primary text-on-primary p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <span className="material-symbols-outlined" data-weight="fill">add</span>
        </button>
      </div>
    </>
  )
}

export default App


export const mockTools = [
  {
    title: "TextGen Pro",
    category: "Natural Language",
    description:
      "Generate professional content, blog posts, and documentation using advanced AI models.",
    image: "https://source.unsplash.com/500x400/?ai,text",
    badges: ["bolt", "verified"],
  },
  {
    title: "Vision OCR",
    category: "Computer Vision",
    description:
      "Extract text from images and scanned documents with high accuracy.",
    image: "https://source.unsplash.com/500x400/?ocr,document",
    badges: ["visibility", "bolt"],
  },
  {
    title: "Image Creator",
    category: "Generation",
    description:
      "Create stunning AI-generated images from simple text prompts.",
    image: "https://source.unsplash.com/500x400/?ai,art",
    badges: ["palette", "auto_awesome"],
  },
  {
    title: "Chat Assistant",
    category: "Conversational AI",
    description:
      "Interact with an intelligent assistant for Q&A, support, and automation.",
    image: "https://source.unsplash.com/500x400/?chatbot,ai",
    badges: ["chat", "verified"],
  },
];