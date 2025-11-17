export default function Card({ title, description, children }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow hover:shadow-indigo-500/20 transition">
      <h2 className="text-xl font-semibold text-indigo-300">{title}</h2>
      {description && (
        <p className="mt-2 text-gray-300 text-sm">{description}</p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
