function Field({ label, htmlFor, error, children }) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm text-secondary">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-loss">{error.message}</p>}
    </div>
  );
}

export default Field;
