function Input({ label, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-2">
      {label && <label className="font-medium text-gray-700">{label}</label>}

      <input
        className={`
         w-full
    bg-slate-800
    border
    border-slate-700
    text-white
    rounded-lg
    px-4
    py-2
    outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:border-blue-500           
          

          ${className}
        `}
        {...props}
      />

      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
}

export default Input;
