function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">

      <div className="absolute w-96 h-96 bg-blue-600/20 blur-3xl rounded-full top-20 left-20"></div>

      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full bottom-20 right-20"></div>

      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8">
        {children}
      </div>

    </div>
  );
}

export default AuthLayout;