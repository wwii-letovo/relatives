import redStarImage from 'https://s6.iimage.su/s/01/gXmXp4MxXg6gQod5OvKBwLiWtSFpw9c3YLDBN30H.png';

interface RedStarProps {
  className?: string;
}

export function RedStar({ className = "" }: RedStarProps) {
  return (
    <img
      src={redStarImage}
      alt="Red Star"
      className={className}
    />
  );
}