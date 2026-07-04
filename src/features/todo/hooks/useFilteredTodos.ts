import { useMemo } from "react";

import { FILTER } from "../constants/filter";
import { SORT } from "../constants/sort";

import { useTodoStore } from "../store/todo.store";

export function useFilteredTodos() {
  const {
    todos,
    search,
    filter,
    sort,
  } = useTodoStore();

  return useMemo(() => {
    let items = [...todos];

    if (search) {
      const keyword = search.toLowerCase();

      items = items.filter((todo) =>
        todo.title.toLowerCase().includes(keyword)
      );
    }

    switch (filter) {
      case FILTER.ACTIVE:
        items = items.filter((todo) => !todo.completed);
        break;

      case FILTER.COMPLETED:
        items = items.filter((todo) => todo.completed);
        break;
    }

    switch (sort) {
      case SORT.NEWEST:
        items.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );
        break;

      case SORT.OLDEST:
        items.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
        );
        break;

      case SORT.ALPHABETICAL:
        items.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case SORT.COMPLETED:
        items.sort(
          (a, b) =>
            Number(b.completed) - Number(a.completed)
        );
        break;
    }

    return items;
  }, [todos, search, filter, sort]);
}