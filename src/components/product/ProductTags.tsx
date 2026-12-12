import styles from './ProductTags.module.css'

export function ProductTags({ tags, notice }: { tags: string[]; notice?: string }) {
  if (tags.length === 0 && !notice) return null
  return (
    <div className="chip-row">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
      {notice && <span className={`tag ${styles.notice}`}>{notice}</span>}
    </div>
  )
}
