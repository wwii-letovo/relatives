import { Link } from "react-router-dom";
import { Hero } from "@/data/heroes";

interface HeroListProps {
  heroes: Hero[];
}

export function HeroList({ heroes }: HeroListProps) {
  // Sort heroes alphabetically by last name
  const sortedHeroes = [...heroes].sort((a, b) => 
    a.lastName.localeCompare(b.lastName)
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedHeroes.map((hero) => (
        <Link
          key={hero.id}
          to={`/hero/${hero.id}`}
          className="group block bg-white border border-orange-200 rounded-lg overflow-hidden hover:shadow-xl hover:shadow-orange-200/50 transition-all duration-300"
        >
          <div className="aspect-[4/5] overflow-hidden bg-orange-50">
            <img
              src={hero.photoUrl}
              alt={`${hero.firstName} ${hero.middleName ? hero.middleName + ' ' : ''}${hero.lastName}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50">
            <h3 className="text-xl mb-1 text-gray-800">
              {hero.lastName} {hero.firstName} {hero.middleName || ''}
            </h3>
            {hero.rank && (
              <p className="text-orange-700 mb-2">{hero.rank}</p>
            )}
            {hero.born && (
              <p className="text-sm text-gray-600">
                {hero.born} {hero.died && `- ${hero.died}`}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}