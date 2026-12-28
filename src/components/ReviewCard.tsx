/**
 * @copyright 2024 Braulio Stefano
 * @license Apache-2.0
 */

interface ReviewCardProps {
  content: string;
  imgSrc: string;
  name: string;
  company: string;
}

const ratings = new Array(5).fill({
  style: { fontVariationSettings: '"FILL" 1' },
});

const ReviewCard = ({ content, imgSrc, name, company }: ReviewCardProps) => {
  return (
    <div className="bg-zinc-800 p-5 rounded-xl min-w-[320px] flex flex-col lg:min-w-[420px] border border-zinc-700/50 hover:bg-zinc-700/40 transition-colors">
      <div className="flex items-center gap-1 mb-3">
        {ratings.map(({ style }, key) => (
          <span
            key={key}
            className="material-symbols-rounded text-yellow-300 text-[18px]"
            style={style}
          ></span>
        ))}
      </div>

      <p className="text-zinc-00 mb-8 leading-relaxed">{content}</p>

      <div className="flex items-center jus gap-3 mt-auto">
        <figure className="img-box rounded-lg w-11 h-11 bg-zinc-700 overflow-hidden shrink-0">
          <img
            src={imgSrc}
            alt={name}
            width={44}
            height={44}
            loading="lazy"
            className="img-cover w-full h-full object-cover"
          />
        </figure>

        <div>
          <p className="text-zinc-200 font-medium">{name}</p>
          <p className="text-xs text-zinc-400 tracking-wider uppercase font-semibold">
            {company}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
