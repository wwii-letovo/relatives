import { useParams, Link } from "react-router-dom";
import { heroes } from "@/data/heroes";
import { ArrowLeft } from "lucide-react";
import { RedStar } from "@/app/components/RedStar";
import { StGeorgeRibbon } from "@/app/components/StGeorgeRibbon";

export function HeroDetail() {
  const { id } = useParams<{ id: string }>();
  const hero = heroes.find((h) => h.id === id);

  if (!hero) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl mb-4">Герой не найден</h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-orange-700 hover:text-orange-800"
          >
            <ArrowLeft className="w-4 h-4" />
            Вернуться к списку героев
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* Decorative elements */}
      <RedStar className="absolute top-20 left-10 w-20 h-20 opacity-10 text-red-700" />
      <RedStar className="absolute top-40 right-16 w-16 h-16 opacity-10 text-red-700" />
      <RedStar className="absolute bottom-32 left-1/4 w-12 h-12 opacity-10 text-red-700" />
      
      <div className="absolute top-0 right-0 w-32 h-64 opacity-15 rotate-45 translate-x-16 -translate-y-16">
        <StGeorgeRibbon vertical />
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white py-8 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-amber-200 hover:text-white mb-6 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-lg">Вернуться к списку героев</span>
          </Link>
          <div className="flex items-center gap-4 mb-3">
            <RedStar className="w-10 h-10 text-yellow-400" />
            <h1 className="text-5xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              {hero.rank && `${hero.rank} `}
              {hero.lastName} {hero.firstName} {hero.middleName || ''}
            </h1>
          </div>
          <div className="h-2 w-64 ml-14">
            <StGeorgeRibbon />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16 relative z-10">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl shadow-red-900/20 overflow-hidden max-w-6xl mx-auto border-4 border-orange-300">
          {/* St. George's Ribbon accent */}
          <div className="h-4 w-full">
            <StGeorgeRibbon />
          </div>
          
          <div className="md:flex">
            {/* Hero Photo */}
            <div className="md:w-2/5 bg-gradient-to-br from-orange-100 to-amber-100 p-8 relative">
              <div className="absolute top-4 right-4">
                <RedStar className="w-8 h-8 text-red-700 opacity-30" />
              </div>
              <div className="bg-white p-3 rounded-lg shadow-xl border-2 border-orange-300">
                <img
                  src={hero.photoUrl}
                  alt={`${hero.firstName} ${hero.middleName ? hero.middleName + ' ' : ''}${hero.lastName}`}
                  className="w-full h-auto rounded"
                />
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <RedStar className="w-8 h-8 text-red-700" />
                <RedStar className="w-8 h-8 text-red-700" />
                <RedStar className="w-8 h-8 text-red-700" />
              </div>
            </div>

            {/* Hero Information */}
            <div className="md:w-3/5 p-10 bg-gradient-to-br from-amber-50/80 to-orange-50/80">
              <div className="mb-8 pb-6 border-b-4 border-orange-300">
                <h2 className="text-4xl mb-4 text-gray-900">
                  {hero.lastName} {hero.firstName} {hero.middleName || ''}
                </h2>
                {hero.rank && (
                  <p className="text-2xl text-red-800 mb-3 flex items-center gap-2">
                    <RedStar className="w-6 h-6" />
                    {hero.rank}
                  </p>
                )}
                {hero.born && (
                  <div className="text-gray-800 space-y-1">
                    <p className="text-lg">
                      <span className="inline-block w-28 font-bold text-red-900">Родился:</span> {hero.born}
                    </p>
                    {hero.died && (
                      <p className="text-lg">
                        <span className="inline-block w-28 font-bold text-red-900">Умер:</span> {hero.died}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-3xl mb-6 text-red-900 flex items-center gap-3">
                  <RedStar className="w-8 h-8" />
                  Биография
                </h3>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-line text-lg">
                    {hero.biography}
                  </p>
                </div>
              </div>

              {hero.submittedBy && (
                <div className="mt-8 pt-6 border-t-2 border-orange-300 bg-orange-50/50 -mx-10 -mb-10 px-10 py-6">
                  <p className="text-base text-gray-700 italic">
                    {hero.submittedBy}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom St. George's Ribbon */}
          <div className="h-4 w-full">
            <StGeorgeRibbon />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-red-950 via-red-900 to-red-950 text-white py-8 mt-16 border-t-4 border-orange-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="h-3 w-full max-w-lg mx-auto mb-4">
            <StGeorgeRibbon />
          </div>
          <p className="text-amber-100 text-lg mb-2">
            Вечная память героям, защитившим нашу Родину
          </p>
          <p className="text-orange-300 text-sm">
            1941 - 1945
          </p>
        </div>
      </footer>
    </div>
  );
}
