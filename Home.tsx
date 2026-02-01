import { useState, useMemo } from "react";
import { heroes } from "@/data/heroes";
import { SearchBar } from "@/app/components/SearchBar";
import { HeroList } from "@/app/components/HeroList";
import { RedStar } from "@/app/components/RedStar";
import { StGeorgeRibbon } from "@/app/components/StGeorgeRibbon";

export function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredHeroes = useMemo(() => {
    if (!searchQuery.trim()) {
      return heroes;
    }

    const query = searchQuery.toLowerCase();
    return heroes.filter(
      (hero) =>
        hero.firstName.toLowerCase().includes(query) ||
        hero.lastName.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* Decorative stars */}
      <RedStar className="absolute top-10 left-10 w-16 h-16 opacity-10 text-red-700" />
      <RedStar className="absolute top-32 right-20 w-12 h-12 opacity-10 text-red-700" />
      <RedStar className="absolute bottom-20 left-1/4 w-14 h-14 opacity-10 text-red-700" />
      <RedStar className="absolute bottom-40 right-1/3 w-10 h-10 opacity-10 text-red-700" />
      
      {/* St. George's Ribbon decoration */}
      <div className="absolute top-0 right-0 w-24 h-48 opacity-20 rotate-45 translate-x-12 -translate-y-12">
        <StGeorgeRibbon vertical />
      </div>
      <div className="absolute bottom-0 left-0 w-24 h-48 opacity-20 -rotate-45 -translate-x-12 translate-y-12">
        <StGeorgeRibbon vertical />
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white py-12 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <RedStar className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl text-center" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              Герои Великой Отечественной войны
            </h1>
            <RedStar className="w-12 h-12 text-yellow-400" />
          </div>
          <div className="h-2 w-full max-w-md mx-auto mb-3">
            <StGeorgeRibbon />
          </div>
          <p className="text-amber-100 text-center text-lg">
            В память о храбрых защитниках Родины
          </p>
        </div>
      </header>

      {/* Search Section */}
      <div className="relative bg-gradient-to-r from-orange-100 via-amber-50 to-orange-100 shadow-lg py-10 border-t-2 border-b-2 border-orange-300">
        <div className="container mx-auto px-4 flex justify-center">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16 relative z-10">
        {filteredHeroes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-700">
              Герои не найдены по запросу "{searchQuery}"
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8 flex items-center justify-between">
              <p className="text-gray-700 text-lg">
                Показано: <span className="font-bold text-red-800">{filteredHeroes.length}</span> {filteredHeroes.length === 1 ? "герой" : "героев"}
              </p>
              <div className="flex gap-2">
                <RedStar className="w-6 h-6 text-red-700" />
                <RedStar className="w-6 h-6 text-red-700" />
                <RedStar className="w-6 h-6 text-red-700" />
              </div>
            </div>
            <HeroList heroes={filteredHeroes} />
          </>
        )}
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
