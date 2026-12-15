import { Card } from './Card'
import { R, Divider, GaneshaCrest, InfoRow } from './Ornaments'

/** Optional custom photo medallion if user sets `photo` in src/data.js */
function CustomPhotoSlot({ photo, alt, className = '' }) {
  if (!photo) return null
  return (
    <R className={`overflow-hidden rounded-t-full border-[0.45cqw] border-[#b58a45] shadow-md ${className}`}>
      <img src={photo} alt={alt} className="h-full w-full object-cover object-top" />
    </R>
  )
}

function scriptSize(text, baseCqw, maxChars = 11) {
  if (!text || text.length <= maxChars) return `${baseCqw}cqw`
  const ratio = Math.max(0.68, maxChars / text.length)
  return `${(baseCqw * ratio).toFixed(2)}cqw`
}

export function GaneshOverlay({ data, active }) {
  return (
    <Card active={active} className="pointer-events-none left-[18%] top-[20.5%] h-[17.5%] w-[64%] justify-center">
      <R as="h1" className="font-display text-[5.9cqw] leading-[1.15] text-[#452815] [text-shadow:0_1px_14px_rgba(255,248,224,0.95)]">
        {data.lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </R>
      <Divider variant="lotus" className="mt-[1.6cqw] w-[28cqw]" color="#6b4a2a" />
    </Card>
  )
}

export function BrideOverlay({ data, active }) {
  const longest = Math.max((data.first || '').length, (data.last || '').length)
  return (
    <Card active={active} className="pointer-events-none left-[47%] top-[26.5%] h-[51.5%] w-[42.5%] justify-center px-[2cqw]">
      <CustomPhotoSlot photo={data.photo} alt={`${data.first} ${data.last}`} className="mb-[2cqw] h-[16cqw] w-[14cqw]" />
      <Divider variant="diamond" className="w-[26cqw]" />
      <R
        as="h2"
        className="mt-[2.4cqw] font-script leading-[1.06] text-[#3a1f12]"
        style={{ fontSize: scriptSize('x'.repeat(longest), 9.0, 11) }}
      >
        {data.title ? <span className="block text-[0.72em]">{data.title}</span> : null}
        <span className="block">{data.first}</span>
        <span className="block">{data.last}</span>
      </R>
      <Divider variant="lotus" className="mt-[2.4cqw] w-[26cqw]" />
      <R as="p" className="mt-[2.6cqw] font-serif text-[3.2cqw] font-semibold leading-[1.45] text-ink">
        <span className="block">{data.relation}</span>
        {data.parents.map((p, idx) => (
          <span key={idx} className="block">
            {p}
          </span>
        ))}
      </R>
      <Divider variant="scroll" className="mt-[3cqw] w-[26cqw]" />
    </Card>
  )
}

export function GroomOverlay({ data, active }) {
  const longest = Math.max((data.title || '').length, (data.first || '').length, (data.last || '').length)
  return (
    <Card active={active} className="pointer-events-none left-[13%] top-[32%] h-[47%] w-[43.5%] justify-center px-[2.5cqw]">
      <CustomPhotoSlot photo={data.photo} alt={`${data.first} ${data.last}`} className="mb-[1.6cqw] h-[14cqw] w-[12cqw]" />
      <R
        as="h2"
        className="font-script leading-[1.05] text-[#3a1f12]"
        style={{ fontSize: scriptSize('x'.repeat(longest), 8.4, 11) }}
      >
        {data.title ? <span className="block">{data.title}</span> : null}
        <span className="block">{data.first}</span>
        <span className="block">{data.last}</span>
      </R>
      <Divider variant="lotus" className="mt-[2.2cqw] w-[26cqw]" />
      <R as="p" className="mt-[2.4cqw] font-serif text-[3.4cqw] font-semibold leading-[1.45] text-ink">
        <span className="block">{data.relation}</span>
        {data.parents.map((p, idx) => (
          <span key={idx} className="block">
            {p}
          </span>
        ))}
      </R>
      <Divider variant="scroll" className="mt-[2.6cqw] w-[26cqw]" />
    </Card>
  )
}

export function MehndiOverlay({ data, active }) {
  return (
    <Card active={active} className="pointer-events-none left-[16.5%] top-[22.5%] h-[36.5%] w-[43.5%] justify-center px-[2.2cqw]">
      <R as="p" className="font-serif text-[3.8cqw] font-semibold text-ink">
        {data.day}
        {data.sup ? <sup className="text-[0.62em]">{data.sup}</sup> : null} {data.monthYear}
      </R>
      <Divider variant="lotus" className="mt-[1.2cqw] w-[24cqw]" />
      <R
        as="h2"
        className="mt-[1.6cqw] font-script leading-[1.08] text-[#352113]"
        style={{ fontSize: scriptSize(data.title, 7.5, 16) }}
      >
        {data.title}
      </R>
      <R className="mt-[1.6cqw] flex w-full items-center justify-center gap-[1.5cqw]">
        <Divider variant="diamond" className="w-[10cqw]" />
        <span className="font-serif text-[3.8cqw] font-semibold text-ink">{data.time}</span>
        <Divider variant="diamond" className="w-[10cqw]" />
      </R>
      <R as="p" className="mt-[2cqw] font-serif text-[3.3cqw] font-semibold leading-[1.38] text-ink">
        {data.lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </R>
    </Card>
  )
}

export function HaldiOverlay({ data, active }) {
  return (
    <Card active={active} className="pointer-events-none left-[10.5%] top-[24.5%] h-[38.5%] w-[41.5%] justify-center px-[2cqw]">
      <R as="p" className="font-serif text-[3.7cqw] font-semibold text-ink">
        {data.day}
        {data.sup ? <sup className="text-[0.62em]">{data.sup}</sup> : null} {data.monthYear}
      </R>
      <Divider variant="lotus" className="mt-[1.2cqw] w-[23cqw]" />
      <R
        as="h2"
        className="mt-[1.8cqw] font-script leading-[1.08] text-[#2f2014]"
        style={{ fontSize: scriptSize(data.title, 7.5, 15) }}
      >
        {data.title}
      </R>
      <R as="p" className="mt-[1.6cqw] font-serif text-[3.4cqw] font-semibold text-ink">
        {data.time}
      </R>
      <Divider variant="lotus" className="mt-[1.4cqw] w-[23cqw]" />
      <R as="p" className="mt-[1.8cqw] font-serif text-[3.3cqw] font-semibold leading-[1.38] text-ink">
        {data.lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </R>
    </Card>
  )
}

export function SangeetOverlay({ data, active }) {
  return (
    <>
      {/* Left vertical stone plaque */}
      {data.plaque?.length ? (
        <Card active={active} className="pointer-events-none left-[0.5%] top-[16.5%] h-[27%] w-[16.5%] justify-center">
          <R as="p" className="font-serif text-[2.85cqw] font-semibold italic leading-[1.36] text-[#4a2e18]">
            {data.plaque.map((word, idx) => (
              <span key={idx} className="block">
                {word}
              </span>
            ))}
          </R>
          <Divider variant="lotus" className="mt-[1cqw] w-[10cqw]" color="#6e4b28" />
        </Card>
      ) : null}

      {/* Main arched card: wide title at top (above groom's hair), details shifted safely right */}
      <Card active={active} className="pointer-events-none left-[41%] top-[18%] h-[39%] w-[53.5%]">
        <R
          as="h2"
          className="mt-[1.8cqw] flex items-baseline justify-center gap-[0.7cqw] whitespace-nowrap font-script leading-none text-[#351c12]"
          style={{ fontSize: scriptSize(data.title, 6.65, 17) }}
        >
          {data.showNotes ? <span className="font-serif text-[0.72em] not-italic">♪</span> : null}
          <span>{data.title}</span>
          {data.showNotes ? <span className="font-serif text-[0.72em] not-italic">♫</span> : null}
        </R>
        <Divider variant="lotus" className="mt-[1.3cqw] w-[24cqw]" />

        <div className="mt-[1.3cqw] flex w-full flex-col items-center pl-[19%] pr-[2cqw]">
          <R as="p" className="font-serif text-[3.75cqw] font-semibold text-ink">
            {data.day}
            {data.sup ? <sup className="text-[0.62em]">{data.sup}</sup> : null} {data.monthYear}
          </R>
          <Divider variant="diamond" className="mt-[1cqw] w-[20cqw]" />
          <R as="p" className="mt-[1cqw] font-serif text-[3.85cqw] font-semibold text-ink">
            {data.time}
          </R>
          <R as="p" className="mt-[1.6cqw] font-serif text-[3.1cqw] font-semibold leading-[1.35] text-ink">
            {data.lines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </R>
          <Divider variant="scroll" className="mt-[1.8cqw] w-[22cqw]" />
        </div>
      </Card>
    </>
  )
}

export function WeddingOverlay({ data, active }) {
  return (
    <>
      {/* Hanging maroon velvet banner on top-left */}
      {data.banner?.length ? (
        <Card active={active} className="pointer-events-none left-[2.2%] top-[3.5%] h-[20%] w-[14.5%] justify-center">
          <R as="p" className="font-serif text-[2.85cqw] font-semibold italic leading-[1.35] text-[#f3d79a] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {data.banner.map((word, idx) => (
              <span key={idx} className="block">
                {word}
              </span>
            ))}
          </R>
          <R as="span" className="mt-[0.6cqw] text-[2.2cqw] text-[#d4a24c]">
            ❖
          </R>
        </Card>
      ) : null}

      {/* Tall arched wedding card on right */}
      <Card active={active} className="left-[57%] top-[12.5%] h-[53.5%] w-[38.5%] justify-center px-[1.8cqw]">
        <R className="pointer-events-none">
          <GaneshaCrest className="w-[9.2cqw]" />
        </R>
        <R
          as="h2"
          className="pointer-events-none mt-[0.4cqw] whitespace-nowrap font-script leading-none text-[#351c12]"
          style={{ fontSize: scriptSize(data.title, 5.2, 16) }}
        >
          {data.title}
        </R>
        {data.tagline ? (
          <R as="p" className="pointer-events-none mt-[0.6cqw] font-caps text-[2.15cqw] tracking-[0.18em] text-[#6d4e2a]">
            — {data.tagline.toUpperCase()} —
          </R>
        ) : null}
        <Divider variant="lotus" className="pointer-events-none mt-[0.6cqw] w-[22cqw]" />

        <div className="pointer-events-none mt-[1.4cqw] flex w-full flex-col gap-[1.8cqw] font-serif text-ink">
          <InfoRow icon="calendar">
            <span className="block text-[2.5cqw] opacity-85">Date</span>
            <span className="block text-[3.3cqw] font-bold">{data.date}</span>
            {data.weekday ? <span className="block text-[2.6cqw]">{data.weekday}</span> : null}
          </InfoRow>
          <InfoRow icon="clock">
            <span className="block text-[2.5cqw] opacity-85">Time</span>
            <span className="block text-[3.3cqw] font-bold">{data.time}</span>
            {data.muhurat ? <span className="block text-[2.8cqw] font-bold">{data.muhurat}</span> : null}
          </InfoRow>
          <InfoRow icon="pin">
            <span className="block text-[2.5cqw] opacity-85">Venue</span>
            <span className="block text-[2.95cqw] font-bold">{data.venue}</span>
            {data.address.map((line, idx) => (
              <span key={idx} className="block text-[2.6cqw]">
                {line}
              </span>
            ))}
          </InfoRow>
        </div>

        {data.mapUrl ? (
          <a
            href={data.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-[1.2cqw] inline-flex items-center gap-[0.8cqw] rounded-full border border-[#8a5d29]/50 bg-[#f6e8c9]/80 px-[2.4cqw] py-[0.5cqw] font-caps text-[2cqw] tracking-wider text-[#5b171d] transition active:scale-95"
          >
            View Map ↗
          </a>
        ) : null}

        <Divider variant="diamond" className="pointer-events-none mt-[1.5cqw] w-[22cqw]" />
        <R as="p" className="pointer-events-none mt-[1cqw] font-serif text-[3.25cqw] font-semibold italic leading-[1.22] text-[#3a2212]">
          {data.footer.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </R>
        <Divider variant="scroll" className="pointer-events-none mt-[0.9cqw] w-[20cqw]" />
      </Card>
    </>
  )
}

export function ReceptionOverlay({ data, active }) {
  return (
    <Card active={active} className="left-[4.5%] top-[18.5%] h-[58%] w-[43%] justify-center px-[2.4cqw]">
      <R className="pointer-events-none">
        <GaneshaCrest className="w-[10.5cqw]" />
      </R>
      <R
        as="h2"
        className="pointer-events-none mt-[0.5cqw] font-script leading-[0.95] text-[#2a1a10]"
        style={{ fontSize: scriptSize(data.title, 10.2, 11) }}
      >
        {data.title}
      </R>
      <Divider variant="lotus" className="pointer-events-none mt-[1.2cqw] w-[25cqw]" />

      <div className="pointer-events-none mt-[1.8cqw] flex w-full flex-col gap-[1.5cqw] font-serif text-ink">
        <InfoRow icon="calendar">
          <span className="block text-[2.7cqw] opacity-85">Date:</span>
          {data.date.map((line, idx) => (
            <span key={idx} className="block text-[3.1cqw] font-semibold">
              {line}
            </span>
          ))}
        </InfoRow>
        <Divider variant="diamond" className="w-[22cqw] self-center opacity-70" />
        <InfoRow icon="clock">
          <span className="block text-[2.7cqw] opacity-85">Time:</span>
          <span className="block text-[3.1cqw] font-semibold">{data.time}</span>
        </InfoRow>
        <Divider variant="diamond" className="w-[22cqw] self-center opacity-70" />
        <InfoRow icon="pin">
          <span className="block text-[2.7cqw] opacity-85">Venue:</span>
          <span className="block text-[3.1cqw] font-semibold">{data.venue}</span>
          {data.address.map((line, idx) => (
            <span key={idx} className="block text-[2.65cqw]">
              {line}
            </span>
          ))}
        </InfoRow>
      </div>

      {data.mapUrl ? (
        <a
          href={data.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-[1.4cqw] inline-flex items-center gap-[0.8cqw] rounded-full border border-[#8a5d29]/50 bg-[#f6e8c9]/80 px-[2.4cqw] py-[0.5cqw] font-caps text-[2cqw] tracking-wider text-[#5b171d] transition active:scale-95"
        >
          View Map ↗
        </a>
      ) : null}

      <Divider variant="lotus" className="pointer-events-none mt-[1.8cqw] w-[24cqw]" />
      <R as="p" className="pointer-events-none mt-[1.3cqw] font-serif text-[3.05cqw] font-semibold leading-[1.36] text-ink">
        {data.footer.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </R>
      <Divider variant="scroll" className="pointer-events-none mt-[1cqw] w-[22cqw]" />
    </Card>
  )
}
