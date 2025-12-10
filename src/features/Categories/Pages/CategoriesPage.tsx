import React, { useEffect, useState } from "react";
import CategoryBox from "../Components/CategoryBox";
import {
  createCategory,
  fetchCategories,
  updateCategory,
} from "../../../api/dataService";
import type { CategoryResponse, CategorySummary } from "@/types/api";
import Button from "@/components/Button";
import { Plus } from "lucide-react";
import CategoryForm from "../Components/CategoryForm";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ToastContainer } from "react-toastify";

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<CategorySummary>({
    defaultCategories: [],
    userCategories: [],
    incomeCategories: [],
    expenseCategories: [],
  });
  const [isOpen, setIsOpen] = useState(false);
  const [formMode, setFormMode] = useState<"add" | "edit">("add");
  const [formData, setFormData] = useState<CategoryResponse | undefined>(
    undefined
  );
  useScrollLock(isOpen);
  const fetchData = async () => {
    try {
      const resData = await fetchCategories();
      setCategories(resData);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const onSubmit = async (payload) => {
    let result: CategoryResponse;
    try {
      if (formMode === "add") {
        result = await createCategory(payload);
      } else {
        result = await updateCategory(payload);
      }
      return result;
    } catch (error) {
      throw new Error(error);
    } finally {
      setIsOpen(false);
      fetchData();
    }
  };
  return (
    <div className="p-5 md:p-10">
      <div className="mb-10 flex flex-col space-y-5 md:space-y-0 md:flex-row md:justify-between">
        <h1 className="text-3xl text-center md:text-left font-semibold text-zinc-700">
          Explore & Manage Categories
        </h1>
        <Button
          className="flex items-center space-x-2 py-3 hover:opacity-90"
          onClick={() => {
            setFormMode("add");
            setFormData(undefined);
            setIsOpen(true);
          }}
        >
          <Plus />
          <span>Add Your Category</span>
        </Button>
      </div>
      <div className="mb-5">
        <h2 className="capitalize mb-5 text-xl text-zinc-700 font-semibold">
          default categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-4">
          {categories &&
            categories.defaultCategories.map((c) => {
              return (
                <CategoryBox
                  key={c.id}
                  category={c}
                  onClick={() => {
                    setFormMode("edit");
                    setFormData(c);
                    setIsOpen(true);
                  }}
                />
              );
            })}
        </div>
      </div>
      {categories.userCategories.length > 0 && <div className="mb-5">
        <h2 className="capitalize mb-5 text-xl text-zinc-700 font-semibold">
          your categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-4">
          {categories.userCategories.map((c) => {
              return (
                <CategoryBox
                  key={c.id}
                  category={c}
                  onClick={() => {
                    setFormMode("edit");
                    setFormData(c);
                    setIsOpen(true);
                  }}
                />
              );
            })}
        </div>
      </div>}
      {isOpen && (
        <CategoryForm
          category={formData}
          mode={formMode}
          onSave={onSubmit}
          onCancel={() => setIsOpen(false)}
        />
      )}
      <ToastContainer />
    </div>
  );
};

export default CategoriesPage;
