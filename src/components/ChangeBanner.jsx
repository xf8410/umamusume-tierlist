import { useLocale } from "../i18n/context"

export default function ChangeBanner() {
  const t = useLocale()
  return (
    <details className="group max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
      <summary className="flex items-center gap-2 cursor-pointer list-none select-none bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 rounded-lg px-4 py-3 text-amber-900 dark:text-amber-100 font-semibold text-sm hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors">
        <span className="inline-block transition-transform duration-200 group-open:rotate-90">
          ▶
        </span>
        {t.changeBannerTitle}
      </summary>
      <div className="bg-amber-50 dark:bg-amber-950 border border-t-0 border-amber-300 dark:border-amber-700 rounded-b-lg px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
        {(t.changeBannerBody || []).map((paragraph, i) => (
          <p key={i} className={i > 0 ? "mt-3" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
    </details>
  )
}
