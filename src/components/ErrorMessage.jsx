const ErrorMessage = ({ message }) => {
  return (
    <div
      role="alert"
      className="my-6 rounded-xl border border-red-500/40 bg-red-500/10 p-6 text-center"
    >
      <p className="mb-4">{message}</p>
      <button
        type="button"
        className="outline-button"
        onClick={() => window.location.reload()}
      >
        Try again
      </button>
    </div>
  );
};

export default ErrorMessage;
