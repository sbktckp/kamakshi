import Link from "next/link";
import PageHead from "@/components/PageHead";

export default function NotFound() {
  return (
    <>
      <PageHead plate="Error 404" title={<>This page <em>never grew.</em></>} />
      <div className="wrap section">
        <Link href="/" className="btn">Back to the tree</Link>
      </div>
    </>
  );
}
