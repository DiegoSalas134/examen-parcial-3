import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { Pagination } from '../../../components/molecules/Pagination'
import { Carousel } from '../../../components/organisms/Carousel'
import { getBrands } from '../services/brand.service'
import type { BrandsResponse } from '../types'

const pageSize = 3

export function BrandsSection() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<BrandsResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    async function loadBrands() {
      try {
        const data = await getBrands(page, pageSize)
        setResponse(data)
      } catch {
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadBrands()
  }, [page])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  const totalPages = response?.totalPages ?? 0
  const slides = response?.brands.map((brand) => ({
    id: brand.id,
    title: brand.name,
    description: brand.description,
  })) ?? []

  return (
    <section className="mt-12">
      <h2 className="mb-6 text-2xl font-bold">Marcas</h2>

      {isLoading && <Spinner label="Cargando marcas..." />}
      {!isLoading && hasError && (
        <p className="text-red-700">No se pudieron cargar las marcas.</p>
      )}
      {!isLoading && !hasError && response && (
        response.brands.length > 0
          ? <Carousel slides={slides} />
          : <p>No hay marcas disponibles</p>
      )}

      {!hasError && totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
        />
      )}
    </section>
  )
}