type SectionHeadingProps = {
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
};

/**
 * Shared section header in the site's type scale: small uppercase label, large tight
 * heading, muted intro. Left aligned, like every section on the page. Colours follow
 * the surrounding band (band-ink or band-paper/cream) via the classes in globals.css.
 */
export default function SectionHeading({ label, title, intro, id }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {label && <p className="label">{label}</p>}
      <h2 id={id} className={`h2 ${label ? 'mt-3' : ''}`}>
        {title}
      </h2>
      {intro && <p className="intro mt-4">{intro}</p>}
    </div>
  );
}
