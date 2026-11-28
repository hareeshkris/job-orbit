import type { ChangeEvent, Dispatch, SetStateAction } from "react";

type JobsFiltersType = {
  selectedJobType: string[];
  setSelectedJobType: Dispatch<SetStateAction<string[]>>;
  categories: string[];
  selectedCategories: string[];
  setSelectedCategories: Dispatch<SetStateAction<string[]>>;
  handleClearFilters: () => void;
};

const JobsFilters = ({
  selectedJobType,
  setSelectedJobType,
  categories,
  selectedCategories,
  setSelectedCategories,
  handleClearFilters,
}: JobsFiltersType) => {
  const handleJobType = (e: ChangeEvent<HTMLInputElement>, type: string) => {
    if (e.target.checked) {
      setSelectedJobType((prev) => [...prev, type]);
    } else {
      setSelectedJobType((prev) =>
        prev.filter((job_type) => job_type !== type),
      );
    }
  };

  const handleCategories = (e: ChangeEvent<HTMLInputElement>, cat: string) => {
    if (e.target.checked) {
      setSelectedCategories((prev) => [...prev, cat]);
    } else {
      setSelectedCategories((prev) =>
        prev.filter((category) => category !== cat),
      );
    }
  };
  return (
    <aside className="jobs-filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <button
          onClick={handleClearFilters}
          type="button"
          className="clear-filters-btn"
        >
          Clear Filters
        </button>
      </div>

      <div className="filter-group">
        <h4>Job Type</h4>
        <label>
          <input
            type="checkbox"
            onChange={(e) => handleJobType(e, "full_time")}
            checked={selectedJobType.includes("full_time")}
            value="full_time"
          />{" "}
          Full-time
        </label>
        <label>
          <input
            type="checkbox"
            value={"part_time"}
            onChange={(e) => handleJobType(e, "part_time")}
            checked={selectedJobType.includes("part_time")}
          />{" "}
          Part-time
        </label>
        <label>
          <input
            type="checkbox"
            value={"contract"}
            onChange={(e) => handleJobType(e, "contract")}
            checked={selectedJobType.includes("contract")}
          />{" "}
          Contract
        </label>
        <label>
          <input
            type="checkbox"
            value={"freelance"}
            onChange={(e) => handleJobType(e, "freelance")}
            checked={selectedJobType.includes("freelance")}
          />{" "}
          Internship
        </label>
      </div>

      <div className="filter-group">
        <h4>Job Categories</h4>
        {categories.map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={selectedCategories.includes(item)}
              onChange={(e) => handleCategories(e, item)}
            />{" "}
            {item}
          </label>
        ))}
      </div>
    </aside>
  );
};

export default JobsFilters;
