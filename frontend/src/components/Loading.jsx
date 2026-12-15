const Loading = () => (
  <div className="flex min-h-[300px] items-center justify-center">
    <div className="text-center">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-green-600"></div>
      <p className="mt-4 text-sm text-slate-500">
        Loading live matches...
      </p>
    </div>
  </div>
);

export default Loading;