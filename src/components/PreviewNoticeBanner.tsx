import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';

export function PreviewNoticeBanner() {
  const { t } = useLanguage();

  if (!PROPERTY_CONFIG.previewMode) {
    return null;
  }

  return (
    <div className="bg-[#EAE3D9] border-b border-[#D6C9BC] text-[#34302C] py-2 px-4 text-center text-xs">
      <p>{t.previewNotice}</p>
    </div>
  );
}
