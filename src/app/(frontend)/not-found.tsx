import { PageHead } from '@/components/PageHead'
import { Button } from '@/components/ui/Button'
import { getSettings } from '@/lib/cms'
import { resolveLink } from '@/lib/links'

/** 404: тексты — «Настройки сайта → Страница 404» */
export default async function NotFound() {
  const s = await getSettings()
  const nf = s.notFound ?? {}
  return (
    <>
      <PageHead label="404" title={nf.title || '404'} intro={nf.text} />
      <div className="pad section">
        <Button link={resolveLink(nf.button, s) ?? { href: '/', label: '←', external: false }} variant="accent" size="lg" />
      </div>
    </>
  )
}
