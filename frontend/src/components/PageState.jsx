export function PageState({ loading, error, emptyMessage, children }) {
  if (loading) return <div className="state-box">Carregando...</div>;
  if (error)
    return (
      <div className="alert">
        <span>{error}</span>
      </div>
    );
  if (!children || (Array.isArray(children) && children.length === 0)) {
    return <div className="state-box">{emptyMessage}</div>;
  }
  return children;
}
