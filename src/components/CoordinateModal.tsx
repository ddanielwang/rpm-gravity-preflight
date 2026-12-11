import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n'
import { Icon } from './Icon'

export function CoordinateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n()
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  const sections = [
    { title: t('coordinate.sphereTitle'), body: t('coordinate.sphereBody') },
    {
      title: t('coordinate.singleTitle'),
      body: t('coordinate.singleBody'),
      formula: t('coordinate.formulaSingle'),
    },
    {
      title: t('coordinate.dualTitle'),
      body: t('coordinate.dualBody'),
      formula: t('coordinate.formulaDual'),
    },
    { title: t('coordinate.heatTitle'), body: t('coordinate.heatBody') },
    { title: t('coordinate.diagTitle'), body: t('coordinate.diagBody') },
    { title: t('coordinate.centrifugeTitle'), body: t('coordinate.centrifugeBody') },
    { title: t('coordinate.signTitle'), body: t('coordinate.signBody') },
  ]

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="modal coordinate-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="coordinate-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="modal-head">
          <div>
            <div className="eyebrow">{t('coordinate.subtitle')}</div>
            <h2 id="coordinate-title">{t('coordinate.title')}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t('coordinate.close')}
          >
            <Icon name="close" size={18} />
          </button>
        </header>

        <div className="modal-body coordinate-grid">
          {sections.map((section) => (
            <section key={section.title} className="coordinate-section">
              <h3>{section.title}</h3>
              <p>{section.body}</p>
              {section.formula ? <code className="formula">{section.formula}</code> : null}
            </section>
          ))}
        </div>

        <footer className="modal-footer">
          <span className="modal-formula">{t('coordinate.footer')}</span>
          <span>SO(3) · g = 9.80665 m/s²</span>
        </footer>
      </div>
    </div>
  )
}
