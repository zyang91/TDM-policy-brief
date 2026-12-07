import { Cite } from './ui'

const photos = [
  {
    image: 'calle26.jpg',
    dimensions: [1400, 755],
    alt: 'TransMilenio buses alongside the platform at Calle 26 in central Bogotá.',
    caption: 'TransMilenio at Calle 26, 2015',
    credit: 'Peter Angritt',
    source: 'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_TransMilenio_Calle_26.JPG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    image: 'ciudad-bolivar.jpg',
    dimensions: [1500, 1000],
    alt: 'TransMiCable cabins above hillside homes in Ciudad Bolívar, Bogotá.',
    caption: 'TransMiCable, Ciudad Bolívar, 2022',
    credit: 'Mussi Katz',
    source: 'https://commons.wikimedia.org/wiki/File:Bogota_(52427948424).jpg',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
]

export function FieldPhotos() {
  return (
    <div className="container field-photos" role="group" aria-label="Bogotá transit photographs">
      {photos.map((photo) => (
        <figure key={photo.image}>
          <img src={`${import.meta.env.BASE_URL}images/${photo.image}`} width={photo.dimensions[0]}
            height={photo.dimensions[1]} alt={photo.alt} loading="lazy" decoding="async" />
          <figcaption>
            <strong>{photo.caption}</strong>
            <span><a className="link" href={photo.source}>{photo.credit} / Wikimedia Commons</a>
              {' · '}<a className="link" href={photo.licenseUrl}>{photo.license}</a></span>
          </figcaption>
        </figure>
      ))}
      <section className="reading-spread field-informal" aria-labelledby="informal-photo-title">
        <figure>
          <img src={`${import.meta.env.BASE_URL}images/informal-brisas.png`} width={536} height={444}
            alt="A red informal passenger van carries bicycles on its roof in Brisas del Volador, Bogotá."
            loading="lazy" decoding="async" />
          <figcaption>
            <strong>Brisas del Volador, Ciudad Bolívar, 17 July 2021</strong>
            <span>Laura Valentina Penagos-Ávila, <a className="link" href="https://revistas.urosario.edu.co/index.php/territorios/article/view/12405">Territorios, figure 15</a>
              {' · '}<a className="link" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></span>
          </figcaption>
        </figure>
        <div className="spread-copy">
          <h2 id="informal-photo-title">Informal transport in Ciudad Bolívar</h2>
          <p className="prose-brief">An informal passenger van carries bicycles uphill in Brisas del Volador. The field study documents how residents combine cycling and shared rides on steep streets <Cite id="villar2024" />.</p>
        </div>
      </section>
    </div>
  )
}
