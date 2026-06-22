import type { Product } from '../types'

interface DeleteConfirmModalProps {
  product: Product
  onConfirm: () => Promise<void>
  onCancel: () => void
}

function DeleteConfirmModal({ product, onConfirm, onCancel }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[32px] bg-white p-8 shadow-2xl">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Confirmar eliminacion</h2>
            <p className="mt-2 text-sm text-slate-500">
              ¿Estás seguro de eliminar <span className="font-semibold text-slate-900">{product.title}</span>? Esta accion no se puede deshacer.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-3xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Eliminar producto
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal
