import { useRef } from "react";
import styles from "./SearchNotes.module.css";

export default function SearchNotes({ searchText, onSearchNotes, onClearNotes }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onClearNotes();
    inputRef.current?.focus();
  };

  return (
    <div className={styles.searchBox}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search Notes"
        value={searchText}
        onChange={(e) => onSearchNotes(e)}
        className={styles.searchInput}
      />

      {searchText && (
        <button
          type="button"
          onClick={handleClear}
          className={styles.clearButton}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
