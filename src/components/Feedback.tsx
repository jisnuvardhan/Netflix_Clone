interface NoticeProps {
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export const ErrorNotice = ({ title, message, actionLabel = 'Try again', onAction }: NoticeProps) => (
  <section className='notice notice--error' role='alert'>
    <p className='eyebrow'>Unable to load</p>
    <h2>{title}</h2>
    <p>{message}</p>
    {onAction && (
      <button className='button button--secondary' type='button' onClick={onAction}>
        {actionLabel}
      </button>
    )}
  </section>
)

export const EmptyNotice = ({ title, message, actionLabel, onAction }: NoticeProps) => (
  <section className='notice'>
    <p className='eyebrow'>Nothing here yet</p>
    <h2>{title}</h2>
    <p>{message}</p>
    {onAction && actionLabel && (
      <button className='button button--primary' type='button' onClick={onAction}>
        {actionLabel}
      </button>
    )}
  </section>
)

export const LoadingRows = () => (
  <div className='loading-rows' aria-label='Loading titles' aria-busy='true'>
    {[0, 1, 2].map((row) => (
      <div className='loading-row' key={row}>
        <div className='skeleton skeleton--heading' />
        <div className='skeleton-list'>
          {[0, 1, 2, 3, 4].map((item) => (
            <div className='skeleton skeleton--poster' key={item} />
          ))}
        </div>
      </div>
    ))}
  </div>
)
