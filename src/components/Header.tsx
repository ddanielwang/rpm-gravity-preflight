import { memo } from 'react'
import { useI18n } from '../i18n'
import { Icon } from './Icon'

interface HeaderProps {
  computing: boolean
  onOpenGuide: () => void
  onExportJson: () => void
  onExportText: () => void
}

function HeaderBase({
  computing,
  onOpenGuide,
  onExportJson,
  onExportText,
}: HeaderProps) {
  const { t, locale, setLocale } = useI18n()

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">
          <span className="brand-core" />
          <span className="brand-orbit orbit-a" />
          <span className="brand-orbit orbit-b" />
        </div>
        <div className="brand-copy">
          <div className="brand-line">
            <h1>{t('app.name')}</h1>
            <span className="brand-chip">SO(3)</span>
          </div>
          <p>{t('app.tagline')}</p>
        </div>
      </div>

      <div className="header-center">
        <span className="header-eyebrow">{t('app.eyebrow')}</span>
        <span className={`engine-status ${computing ? 'computing' : ''}`}>
          <span className="status-dot" />
          {computing ? t('header.computing') : t('header.synced')}
        </span>
      </div>

      <nav className="header-actions" aria-label={t('aria.primaryNav')}>
        <button
          type="button"
          className="header-button"
          onClick={onOpenGuide}
          title={t('header.coordinates')}
          aria-label={t('aria.openCoordinates')}
        >
          <Icon name="info" size={16} />
          <span>{t('header.coordinates')}</span>
        </button>
        <div className="export-group">
          <button
            type="button"
            className="header-button"
            onClick={onExportJson}
            aria-label={t('aria.exportJson')}
            disabled={computing}
          >
            <Icon name="download" size={15} />
            <span>{t('header.exportJson')}</span>
          </button>
          <button
            type="button"
            className="header-button icon-only"
            onClick={onExportText}
            aria-label={t('aria.exportText')}
            title={t('header.exportText')}
            disabled={computing}
          >
            <Icon name="file" size={16} />
          </button>
        </div>
        <div className="lang-switch" role="group" aria-label={t('header.language')}>
          <Icon name="globe" size={15} />
          <button
            type="button"
            className={locale === 'zh' ? 'active' : ''}
            onClick={() => setLocale('zh')}
            aria-pressed={locale === 'zh'}
            aria-label={t('aria.languageZh')}
          >
            中文
          </button>
          <span className="lang-divider" />
          <button
            type="button"
            className={locale === 'en' ? 'active' : ''}
            onClick={() => setLocale('en')}
            aria-pressed={locale === 'en'}
            aria-label={t('aria.languageEn')}
          >
            EN
          </button>
        </div>
      </nav>
    </header>
  )
}

export const Header = memo(HeaderBase)
