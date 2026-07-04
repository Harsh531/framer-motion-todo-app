import { ClipboardList } from "lucide-react";

export default function TodoEmpty() {
  return (
    <div className="rounded-xl border border-dashed p-12 text-center">
      <ClipboardList
        size={50}
        className="mx-auto mb-4 opacity-40"
      />

      <h2 className="text-xl font-semibold">
        No Todos Yet
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Add your first task above.
      </p>
    </div>
  );
}