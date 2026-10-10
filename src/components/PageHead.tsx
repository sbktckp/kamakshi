export default function PageHead({ plate, title, lead }: { plate: string; title: React.ReactNode; lead?: string }) {
  return (
    <section className="page-head">
      <div className="ph-art" aria-hidden="true">
        <i className="c1" />
        <i className="c2" />
        <i className="dots" />
      </div>
      <div className="wrap ph-in">
        <p className="label mono">{plate}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
