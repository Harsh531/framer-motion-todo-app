import { Search } from "lucide-react";

import { FILTER } from "../constants/filter";
import { SORT, type Sort } from "../constants/sort";
import { useTodoStore } from "../store/todo.store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TodoToolbar() {
  const search = useTodoStore((state) => state.search);
  const filter = useTodoStore((state) => state.filter);
  const sort = useTodoStore((state) => state.sort);

  const setSearch = useTodoStore((state) => state.setSearch);
  const setFilter = useTodoStore((state) => state.setFilter);
  const setSort = useTodoStore((state) => state.setSort);

  return (
    <section className="space-y-4 rounded-xl border p-4">
      {/* Search */}

      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
        />

        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search todos..."
          className="w-full rounded-lg border py-2 pl-10 pr-3"
        />
      </div>

      {/* Filters */}

      <div className="flex gap-2">
        {(Object.keys(FILTER) as Array<keyof typeof FILTER>).map((key) => (
          <Button
            key={key}
            type="button"
            onClick={() => setFilter(FILTER[key])}
            className={`rounded-lg border px-4 py-2 transition ${
              filter === FILTER[key]
                ? "bg-blue-600 text-white"
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            {FILTER[key]}
          </Button>
        ))}
      </div>

      {/* Sort */}

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value as Sort)}
        className="w-full rounded-lg border p-2"
      >
        {(Object.keys(SORT) as Array<keyof typeof SORT>).map((key) => (
          <option
            key={key}
            value={SORT[key]}
          >
            {SORT[key]}
          </option>
        ))}
      </select>
    </section>
  );
}