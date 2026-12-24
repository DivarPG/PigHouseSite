import { ChevronDown, Search } from "lucide-react";
interface Props {
  input: string;
  setInput: (input: string) => void;
  sort: string;
  setSort: (sort: string) => void;
}
export function PigFilters({ input, setInput, sort, setSort }: Props) {
  return (
    <div className="row">
      <span className="control">
        <Search />
        <input
          aria-label="Поиск"
          type="search"
          placeholder="Кличка, окрас, описание"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </span>
      <div className="sort-field">
        <select
          aria-label="Сортировка"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Сначала новые</option>
          <option value="name">По кличке</option>
          <option value="age">По возрасту</option>
        </select>
        <ChevronDown aria-hidden="true" size={20} />
      </div>
    </div>
  );
}
