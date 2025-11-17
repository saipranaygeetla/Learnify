import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackButton({ label = "Back" }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6"
    >
      <ArrowLeft size={20} />
      {label}
    </button>
  );
}
