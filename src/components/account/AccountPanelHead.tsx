import styles from './AccountPanelHead.module.css'

export function AccountPanelHead({ id, title, lede }: { id: string; title: string; lede: string }) {
  return (
    <div className={styles.root}>
      <h2 id={id} className={`disp ${styles.title}`}>
        {title}
      </h2>
      <p className={styles.lede}>{lede}</p>
    </div>
  )
}
