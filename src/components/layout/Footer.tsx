import { brand } from '@/theme'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {brand.brandName}. National average cost
          estimates for materials.
        </p>
      </div>
    </footer>
  )
}
