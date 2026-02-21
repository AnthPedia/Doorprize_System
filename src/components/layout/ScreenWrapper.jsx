export default function ScreenWrapper({ theme, children }) {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: theme.primary,
        color: theme.secondary,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
}
