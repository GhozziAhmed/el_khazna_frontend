import React, { useEffect, useMemo, useState } from "react";
import type { Category, CategoryType } from "@/types/api";
import { getIconComponent, availableIcons } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Save,
  Search,
  X,
} from "lucide-react";
import { Slide, toast } from "react-toastify";

interface CategoryCreate {
  name: string;
  type: string;
  icon: string;
}
type CategoryUpdate = Category;
type CategoryFormPayload = CategoryCreate | CategoryUpdate;

interface Props {
  category?: Category;
  mode: "add" | "edit";
  onSave?: (category: CategoryFormPayload) => Promise<void> | void;
  onCancel?: () => void;
}

const getIconsPerPageForWidth = (width: number) => {
  // Adjust these breakpoints and counts as needed
  if (width < 640) return 18; // small screens (mobile)
  if (width < 768) return 24; // small screens (mobile)
  return 30; // large screens (desktop)
};

const CategoryForm: React.FC<Props> = ({
  category,
  mode,
  onSave,
  onCancel,
}) => {
  const [iconsPerPage, setIconsPerPage] = useState<number>(() =>
    typeof window !== "undefined" ? getIconsPerPageForWidth(window.innerWidth) : 30
  );
  useEffect(() => {
    const handleResize = () => {
      const perPage = getIconsPerPageForWidth(window.innerWidth);
      setIconsPerPage(perPage);
    };

    window.addEventListener("resize", handleResize);
    // run once in case SSR initial size differs
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const [name, setName] = useState<string>(category?.name ?? "");
  const [type, setType] = useState<CategoryType>(
    (category?.type as CategoryType) ?? "EXPENSE"
  );
  const colors =
    type === "EXPENSE"
      ? {
          primary: "bg-red-500",
          hover: "not-disabled:hover:bg-red-600",
          active: "bg-red-600",
          text: "text-red-600",
        }
      : {
          primary: "bg-green-500",
          hover: "not-disabled:hover:bg-green-600",
          active: "bg-green-600",
          text: "text-green-600",
        };
  const [icon, setIcon] = useState<string | undefined>(category?.icon ?? "");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredIcons = useMemo(() => {
    const lowerCaseSearch = searchTerm.toLowerCase();
    return availableIcons.filter((iconName) =>
      iconName.toLowerCase().includes(lowerCaseSearch)
    );
  }, [searchTerm]);
  const totalPages = Math.ceil(filteredIcons.length / iconsPerPage);
  const paginatedIcons = useMemo(() => {
    const startIndex = (currentPage - 1) * iconsPerPage;
    const endIndex = startIndex + iconsPerPage;
    return filteredIcons.slice(startIndex, endIndex);
  }, [filteredIcons, currentPage, iconsPerPage]);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // IMPORTANT: Reset page to 1 whenever the search term changes
  };
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  useEffect(() => {
    // adjust current page if it exceeds newly computed total pages
    setCurrentPage((prev) => (prev > totalPages ? totalPages || 1 : prev));
  }, [iconsPerPage, totalPages]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setName(category?.name ?? "");
    setType((category?.type as CategoryType) ?? "EXPENSE");
    setIcon(category?.icon ?? "");
  }, [category]);
  const IconPreview = useMemo(() => getIconComponent(icon || "Ban"), [icon]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Category name is required !", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "light",
        closeButton: false,
        transition: Slide,
      });
      return;
    }

    try {
      setIsSubmitting(true);
      if (mode === "add") {
        const payload: CategoryCreate = {
          name: name.trim(),
          type,
          icon: icon?.trim() ?? "",
        };
        await onSave?.(payload);
        toast.success("Category Created successfully !", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: true,
          progress: undefined,
          theme: "light",
          closeButton: false,
          transition: Slide,
        });
      } else {
        // Guard: ensure we have an id for edit mode
        if (!category?.id) {
          toast.error("invalid category id or not provided !", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "light",
            closeButton: false,
            transition: Slide,
          });
          return;
        }
        const payload: CategoryUpdate = {
          ...category,
          name: name.trim(),
          type,
          icon: icon?.trim() ?? "",
        };
        await onSave?.(payload);
        toast.success("Category updated successfully !", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: true,
          progress: undefined,
          theme: "light",
          closeButton: false,
          transition: Slide,
        });
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Failed to save category:", err);
      toast.error("server error", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "light",
        closeButton: false,
        transition: Slide,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-5">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => onCancel?.()}
        aria-hidden
      />

      {/* dialog */}
      <div className="p-4 sm:p-6 md:p-8 w-2xl max-w-2xl mx-auto bg-white shadow-xl rounded-xl relative overflow-y-auto">
        <div className="flex justify-between items-center border-b mb-6 pb-3">
          <h1 className="text-3xl font-bold text-gray-800">
            {name || "New Category"}
          </h1>
          <button
            className="cursor-pointer p-2 rounded-full flex justify-center items-center hover:bg-gray-200 text-zinc-700"
            onClick={onCancel}
          >
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* --- 1. Category Type Toggle --- */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Type
            </label>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {/* Expense Button */}
              <button
                type="button"
                onClick={() => setType("EXPENSE")}
                className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-semibold transition duration-200 cursor-pointer
                ${
                  type === "EXPENSE"
                    ? "bg-white shadow-md text-red-600"
                    : "text-gray-500 hover:bg-gray-200"
                }`}
              >
                <Minus className="h-4 w-4 mr-1" /> Expense
              </button>

              {/* Income Button */}
              <button
                type="button"
                onClick={() => setType("INCOME")}
                className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-semibold transition duration-200 cursor-pointer
                ${
                  type === "INCOME"
                    ? "bg-white shadow-md text-green-600"
                    : "text-gray-500 hover:bg-gray-200"
                }`}
              >
                <Plus className="h-4 w-4 mr-1" /> Income
              </button>
            </div>
          </div>

          {/* --- 2. Category Name Input --- */}
          <div>
            <label
              htmlFor="category-name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Name
            </label>
            <div className="relative">
              <input
                id="category-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                placeholder="e.g., Groceries, Salary, Rent"
              />
              {/* Display the selected icon inside the input field */}
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconPreview
                  className={`h-6 w-6 transition duration-200 ${
                    type === "EXPENSE" ? "text-red-500" : "text-green-500"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* --- 3. Icon Selector Grid --- */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Icon ({filteredIcons.length} total available)
            </label>

            {/* Search Input for Icons */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search icons (e.g., car, food, house)"
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>

            {/* Icon Grid (Scrollable) */}
            <div className="bg-gray-50 p-3 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-3 h-44">
                {paginatedIcons.length > 0 ? (
                  paginatedIcons.map((iconName) => {
                    const Icon = getIconComponent(iconName);
                    const isSelected = icon === iconName;

                    return (
                      <button
                        key={iconName}
                        type="button"
                        onClick={() => setIcon(iconName)}
                        className={`
                          p-3 rounded-lg transition duration-150 relative size-12 cursor-pointer
                          ${
                            isSelected
                              ? `${colors.primary} text-white shadow-lg transform scale-110`
                              : "bg-white text-gray-600 hover:bg-gray-200 hover:shadow-md"
                          }
                        `}
                        title={iconName}
                      >
                        <Icon className="" />
                      </button>
                    );
                  })
                ) : (
                  <div className="col-span-10 text-center py-6 text-gray-500">
                    No icons found matching "{searchTerm}"
                  </div>
                )}
              </div>
            </div>

            {/* Pagination Controls */}
            {
              <div className="flex justify-between items-center mt-4">
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="cursor-pointer flex items-center px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-default transition"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </button>

                <span className="text-sm font-medium text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="cursor-pointer flex items-center px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-default transition"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            }
          </div>

          {/* --- 4. Submit Button --- */}
          <div className="flex justify-end">
            <div className="flex space-x-2">
              <button
                className="border-2 border-zinc-400 rounded-xl px-6 py-3 text-zinc-600 text-base font-medium cursor-pointer"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !name}
                className={`flex items-center justify-center py-3 px-6 border border-transparent cursor-pointer
            rounded-xl shadow-md text-base font-medium text-white disabled:cursor-default
            ${
              isSubmitting ? "bg-gray-400" : `${colors.primary} ${colors.hover}`
            }
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition duration-150`}
              >
                {isSubmitting ? (
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : (
                  <Save className="h-5 w-5 mr-2" />
                )}
                {isSubmitting ? "Saving..." : "Save Category"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryForm;
