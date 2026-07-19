import { FaAngleRight } from "react-icons/fa";

export function QuestionItem({ question, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left p-md bg-surface-container-high rounded-lg border border-outline-variant hover:border-primary transition-colors flex justify-between items-center group cursor-pointer w-full"
    >
      <span className="font-body-md text-body-md text-primary">{question}</span>
      <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
        <FaAngleRight />
      </span>
    </button>
  );
}
