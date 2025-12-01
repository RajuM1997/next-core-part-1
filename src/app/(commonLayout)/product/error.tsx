"use client";
const ErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <div>
      <p className="text-center text-red-500 text-xl">Something went wrong</p>
      <p className="text-center text-red-500 text-xl">{error?.message}</p>
      <div className="text-center">
        <button onClick={() => reset()}>Refresh</button>
      </div>
    </div>
  );
};

export default ErrorPage;
