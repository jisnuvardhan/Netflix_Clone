import ContentCard from './ContentCard'
import { MediaSection, TmdbMedia } from '../types/tmdb'

interface ContentRowProps {
  section: MediaSection
}

export const ContentGrid = ({ items }: { items: TmdbMedia[] }) => (
  <div className='content-grid'>
    {items.map((item) => (
      <ContentCard key={`${item.media_type}-${item.id}`} item={item} />
    ))}
  </div>
)

const ContentRow = ({ section }: ContentRowProps) => (
  <section className='content-row' aria-labelledby={`section-${section.id}`}>
    <div className='section-heading'>
      <div>
        <h2 id={`section-${section.id}`}>{section.title}</h2>
        <p>{section.description}</p>
      </div>
      <span className='section-heading__hint' aria-hidden='true'>Scroll to explore →</span>
    </div>
    <ContentGrid items={section.items} />
  </section>
)

export default ContentRow
