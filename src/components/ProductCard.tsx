import { memo } from 'react'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const image = product.images?.[0] ?? 'https://placehold.co/480x320?text=Sin+imagen'

  return (
    <article className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="h-48 overflow-hidden bg-slate-100">
        <img src={image} alt={product.title} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{product.title}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {product.category?.name ?? `Categoría ${product.categoryId ?? '—'}`}
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm leading-6 text-slate-600 max-h-16 overflow-hidden text-ellipsis">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={() => onDelete(product)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  )
}

export default memo(ProductCard)
