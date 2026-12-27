import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Loader2, MapPin, Route, X } from 'lucide-react'

const MAPA_BASE_URL = 'https://mapadefincasupcj.netlify.app'

function MapaOperativoModalContent({ url, modo, onClose }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const isRutas = modo === 'rutas-ingenio'
  const modalTitle = isRutas
    ? 'Rutas de Fincas hacia Ingenio San Nicolás'
    : 'Ubica tu finca más cercana o Taller Agrícola'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mapa-operativo-modal-title"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#003A70]/55 backdrop-blur-[3px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:h-[86vh]"
      >
        <div className="h-[4px] w-full shrink-0 bg-gradient-to-r from-[#008F4C] via-[#7EC34A] to-[#FFDD09]" />

        <div className="flex shrink-0 items-center justify-between gap-3 bg-[#003A70] px-4 py-3 text-white sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#FFDD09]">
              {isRutas ? (
                <Route className="h-4 w-4" strokeWidth={2.2} />
              ) : (
                <MapPin className="h-4 w-4" strokeWidth={2.2} />
              )}
            </span>
            <h2
              id="mapa-operativo-modal-title"
              className="truncate text-sm font-extrabold tracking-tight text-white sm:text-base"
            >
              {modalTitle}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:px-3"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#FFDD09]" />
              <span className="hidden sm:inline">Abrir en pantalla completa</span>
              <span className="sm:hidden">Pantalla completa</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor operativo"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#F5F6F7]">
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F5F6F7] px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9EA9A]/60 text-[#008F4C]">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#003A70]">
                Cargando visor operativo UPCJ...
              </p>
              <p className="mt-1 text-xs text-[#636466]">
                Solo tomará unos segundos.
              </p>
            </div>
          )}

          <iframe
            src={url}
            title="Visor operativo UPCJ"
            allow="geolocation"
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-0"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function MapaOperativoModal({ isOpen, onClose, modo = 'aptitud' }) {
  const safeModo = modo === 'rutas-ingenio' ? 'rutas-ingenio' : 'aptitud'
  const url = `${MAPA_BASE_URL}/?embed=${safeModo}`

  return (
    <AnimatePresence>
      {isOpen && (
        <MapaOperativoModalContent
          key={url}
          url={url}
          modo={safeModo}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}
