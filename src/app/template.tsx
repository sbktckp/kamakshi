// A template re-mounts on every navigation, so each page "feeds through the press" as it arrives.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
