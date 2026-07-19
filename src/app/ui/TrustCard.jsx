import { CiChat1 } from "react-icons/ci";
import { MdOutlineLanguage } from "react-icons/md";
import { FaLock } from "react-icons/fa";


export function TrustCard({ icon, title, description }) {
  const iconMap = {
    CiChat1,
    MdOutlineLanguage,
    FaLock,
  };
  const Icon = iconMap[icon];
  
  return (
    <div className="p-lg bg-surface-container-low border border-outline-variant rounded-md flex flex-col gap-sm">
      <span className="material-symbols-outlined text-primary text-2xl"> {Icon && <Icon className="text-primary text-2xl" />}</span>
      <h4 className="font-label-md text-label-md text-primary uppercase">{title}</h4>
      <p className="font-label-md text-label-md text-on-surface-variant">{description}</p>
    </div>
  );
}
