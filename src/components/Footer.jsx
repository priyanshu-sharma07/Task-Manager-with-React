export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm sm:flex-row sm:text-left">
        <p className="shrink-0 font-semibold text-slate-800">Task Manager</p>

        <p className="text-slate-500">
          Organise your work, focus on what matters and finish one task at a
          time.
        </p>

        <p className="shrink-0 text-slate-400">
          © {new Date().getFullYear()} Task Manager
        </p>
      </div>
    </footer>
  );
}
