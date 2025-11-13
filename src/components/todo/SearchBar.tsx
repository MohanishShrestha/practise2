import { Input } from "@/components/ui/input";
import { useTodos } from "../../contexts/TodoContext";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useTodos();

  return (
    <div className="mt-6 mb-4 w-full flex justify-center">
      <Input
        className="w-full max-w-md"
        placeholder="🔍 Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
