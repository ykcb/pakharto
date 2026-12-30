import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Logo "Powered by YKCB Channel & Channel 8" di bawah footer tiap halaman.
 * Logo yang sama dipakai di footer /buku dan citra.pakharto.my.id;
 * alas putih membulat (custom.scss) supaya terbaca di mode terang/gelap.
 */
const PoweredBy: QuartzComponent = () => {
  return (
    <div class="powered-by">
      <img src="/static/powered-by.png" alt="Powered by YKCB Channel & Channel 8" />
    </div>
  )
}

export default (() => PoweredBy) satisfies QuartzComponentConstructor
