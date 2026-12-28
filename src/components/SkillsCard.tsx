/**
 * @copyright 2024 Braulio Stefano
 * @license Apache-2.0
 */

interface SkillsCardProps {
  imgSrc: string;
  label: string;
  desc: string;
  classes?: string;
}

const SkillsCard = ({ imgSrc, label, desc, classes }: SkillsCardProps) => {
  return (
    <div
      className={
        'flex items-center gap-3 ring-2 ring-inset ring-zinc-50/10 rounded-2xl p-3 hover:bg-zinc-800 transition-colors group ' +
        classes
      }
    >
      <figure className="bg-zinc-700/50 rounded-lg overflow-hidden w-12 h-12 p-2 group-hover:bg-zinc-900 transition-colors">
        <img src={imgSrc} alt={label} width={32} height={32} />
      </figure>

      <div className="">
        <h3>{label}</h3>
        <p className="text-zinc-400 text-sm">{desc}</p>
      </div>
    </div>
  );
};

export default SkillsCard;
