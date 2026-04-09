import Link from "next/link";

export default function ClientNotFound() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <h1 className="text-xl font-semibold text-zinc-100">Client not found</h1>
      <p className="mt-2 text-sm text-zinc-500">
        That slug does not match a current client in the repository.
      </p>
      <Link
        href="/clients"
        className="mt-6 inline-block text-sm font-medium text-indigo-400 hover:text-indigo-300"
      >
        Back to directory
      </Link>
    </div>
  );
}
