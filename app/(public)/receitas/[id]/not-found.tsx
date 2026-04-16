import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl font-bold text-amber-500">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Receita não encontrada</h1>
      <p className="mt-2 text-neutral-500">
        A receita que você procura não existe ou foi removida.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-amber-500 px-5 py-2.5 font-medium text-white hover:bg-amber-600 transition-colors"
      >
        Voltar para a lista
      </Link>
    </div>
  );
}
