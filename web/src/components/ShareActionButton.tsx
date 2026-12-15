import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { toAbsoluteUrl } from '../config/seo';
import { useLanguage } from '../contexts/LanguageContext';

interface ShareActionButtonProps {
  title: string;
  text?: string;
  relativePath: string;
  compact?: boolean;
}

export function ShareActionButton({
  title,
  text,
  relativePath,
  compact = false,
}: ShareActionButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const absoluteUrl = toAbsoluteUrl(relativePath);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: text ?? `${title} — Digital Quetta`,
          url: absoluteUrl,
        });
        return;
      } catch {
        // User canceled or Web Share unavailable; fall through to clipboard copy.
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(absoluteUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={compact ? 'icon-btn' : 'btn btn-outline'}
      style={
        compact
          ? { minWidth: 36, minHeight: 36 }
          : { minHeight: 40, padding: '7px 12px', fontSize: '0.84rem' }
      }
      onClick={(e) => {
        e.stopPropagation();
        void handleShare();
      }}
      aria-label={`Share ${title}`}
      title={copied ? t('copiedLabel') : t('shareLabel')}
    >
      {copied ? <Check size={15} color="var(--emerald)" /> : <Share2 size={15} />}
      {!compact && <span>{copied ? t('copiedLabel') : t('shareLabel')}</span>}
    </button>
  );
}
