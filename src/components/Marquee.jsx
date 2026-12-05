const rows = [
  {
    text: 'One connected network · Complete visibility · Stay protected ·',
    direction: 'left',
    className: 'marquee-row-a',
  },
  {
    text: 'Stay protected · Fleet · Identity · Security · Network · Updates ·',
    direction: 'right',
    className: 'marquee-row-b',
  },
  {
    text: 'Complete visibility · One connected network · Stay protected ·',
    direction: 'left',
    className: 'marquee-row-c',
  },
]

function MarqueeTrack({ text, copies = 4 }) {
  const content = Array.from({ length: copies }, () => text).join(' ')
  return (
    <>
      <span>{content}</span>
      <span aria-hidden="true">{content}</span>
    </>
  )
}

export default function Marquee() {
  return (
    <section className="marquee-section" aria-label="NetworkWise themes">
      <div className="marquee-fade marquee-fade-left" aria-hidden="true" />
      <div className="marquee-fade marquee-fade-right" aria-hidden="true" />
      {rows.map((row) => (
        <div
          key={row.className}
          className={`marquee-row ${row.className} marquee-${row.direction}`}
        >
          <div className="marquee-track">
            <MarqueeTrack text={row.text} />
          </div>
        </div>
      ))}
    </section>
  )
}
