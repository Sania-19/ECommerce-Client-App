import React, { useEffect, useState } from "react";
import {
  FiPlus,
  FiEdit2,
  FiSearch,
  FiEye,
  FiTrash2,
  FiAlertTriangle,
  FiX,
  FiRotateCcw,
} from "react-icons/fi";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { formatDate } from "../../utils/date-format";
import {
  getAllCategories,
  deleteCategory,
  restoreCategory,
} from "../../services/category-service";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [restoringId, setRestoringId] = useState(null);

  const navigate = useNavigate();

  const loadCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategories(response.data || []);
    } catch (error) {
      console.log("Category Error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const filteredCategories = categories.filter((category) =>
    category.name?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDeleteClick = (category) => {
    setDeleteTarget(category);
  };

  const handleCancelDelete = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setIsDeleting(true);
    try {
      await deleteCategory(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" deleted successfully`);
      setCategories((prev) =>
        prev.map((c) =>
          c.id === deleteTarget.id ? { ...c, isActive: false } : c,
        ),
      );
      setDeleteTarget(null);
    } catch (error) {
      console.log("Delete Category Error", error);
      toast.error("Failed to delete category. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleRestore = async (category) => {
    setRestoringId(category.id);
    try {
      await restoreCategory(category.id);
      toast.success(`"${category.name}" activated successfully`);
      setCategories((prev) =>
        prev.map((c) =>
          c.id === category.id ? { ...c, isActive: true } : c,
        ),
      );
    } catch (error) {
      console.log("Restore Category Error", error);
      toast.error("Failed to activate category. Please try again.");
    } finally {
      setRestoringId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Categories</h1>

          <p className="text-xs text-gray-500 mt-1">
            Manage and organize your product categories
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/categories/create")}
          className="
            flex items-center gap-2
            bg-[#1F4D3A]
            hover:bg-[#17392b]
            text-white
            text-xs
            font-medium
            px-4
            py-2
            rounded-md
            transition
          "
        >
          <FiPlus size={14} />
          Add Category
        </button>
      </div>

      {/* Main Card */}
      <div
        className="
          bg-white
          border
          border-gray-200
          rounded-lg
          shadow-sm
          overflow-hidden
        "
      >
        {/* Toolbar */}
        <div
          className="
            flex
            justify-between
            items-center
            px-5
            py-4
            border-b
          "
        >
          <span className="text-sm font-medium text-gray-700">
            Category List
          </span>

          <div
            className="
              flex
              items-center
              gap-2
              bg-gray-50
              border
              border-gray-200
              rounded-md
              px-3
              py-2
              w-64
            "
          >
            <FiSearch size={14} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-full
                bg-transparent
                outline-none
                text-xs
                text-gray-700
              "
            />
          </div>
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs text-gray-500">
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="py-10 text-center text-xs text-gray-500">
            No categories found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  className="
                      bg-gray-50
                      border-b
                      text-[11px]
                      uppercase
                      tracking-wide
                      text-gray-500
                    "
                >
                  <th className="text-left px-5 py-3 font-medium">Name</th>

                  <th className="text-left px-5 py-3 font-medium">Status</th>

                  <th className="text-left px-5 py-3 font-medium">CreatedOn</th>

                  <th className="text-left px-5 py-3 font-medium">Details</th>

                  <th className="text-center px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    className="
                          border-b
                          last:border-none
                          hover:bg-gray-50
                          transition
                        "
                  >
                    <td
                      className="
                            px-5
                            py-3
                            text-left
                            text-sm
                            font-medium
                            text-gray-700"
                    >
                      {category.name}
                    </td>

                    <td
                      className="
                            pl-2
                            pr-5
                            py-3
                            text-left"
                    >
                      {category.isActive ? (
                        <span
                          className="
                                inline-flex
                                items-center
                                rounded-full
                                bg-green-50
                                text-[#1F4D3A]
                                px-3
                                py-1
                                text-[11px]
                                font-medium"
                        >
                          Active
                        </span>
                      ) : (
                        <span
                          className="
                                inline-flex
                                items-center
                                rounded-full
                                bg-gray-100
                                text-gray-500
                                px-3
                                py-1
                                text-[11px]
                                font-medium"
                        >
                          Inactive
                        </span>
                      )}
                    </td>

                    <td
                      className="
                            pl-2
                            pr-5
                            py-3
                            text-left
                            text-xs
                            text-gray-500"
                    >
                      {formatDate(category.createdOn)}
                    </td>

                    {/* DETAILS */}
                    <td
                      className="
                            px-5
                            py-3
                            text-left"
                    >
                      <button
                        onClick={() => {
                          navigate(
                            `/admin/categories/categoryDetails/${category.id}`,
                          );
                        }}
                        className="
                               inline-flex
                               items-center
                               gap-1
                               text-blue-600
                               hover:text-blue-700
                               text-xs
                               font-medium
                               transition"
                      >
                        <FiEye size={14} />
                        View
                      </button>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {category.isActive ? (
                          <>
                            {/* EDIT */}
                            <button
                              onClick={() =>
                                navigate(
                                  `/admin/categories/UpdateCategory/${category.id}`,
                                )
                              }
                              className="
                                  inline-flex
                                  items-center
                                  gap-1
                                  text-[#1F4D3A]
                                  hover:text-[#16382b]
                                  text-xs
                                  font-medium
                                  transition"
                            >
                              <FiEdit2 size={13} />
                              Edit
                            </button>

                            <span className="text-gray-400 text-xs">/</span>

                            {/* DELETE */}
                            <button
                              onClick={() => handleDeleteClick(category)}
                              className="
                                      inline-flex
                                      items-center
                                      gap-1
                                      text-red-600
                                      hover:text-red-700
                                      text-xs
                                      font-medium
                                      transition"
                            >
                              <FiTrash2 size={13} />
                              Delete
                            </button>
                          </>
                        ) : (
                          /* ACTIVATE */
                          <button
                            onClick={() => handleRestore(category)}
                            disabled={restoringId === category.id}
                            className="
                                inline-flex
                                items-center
                                gap-1
                                text-[#1F4D3A]
                                hover:text-[#16382b]
                                text-xs
                                font-medium
                                transition
                                disabled:opacity-50"
                          >
                            {restoringId === category.id ? (
                              <span className="w-3 h-3 border-2 border-[#1F4D3A]/30 border-t-[#1F4D3A] rounded-full animate-spin" />
                            ) : (
                              <FiRotateCcw size={13} />
                            )}
                            Activate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          className="
            fixed inset-0 z-50
            flex items-center justify-center
            bg-black/40
            px-4
          "
          onClick={handleCancelDelete}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              bg-white
              w-full
              max-w-sm
              rounded-lg
              shadow-xl
              p-5
              animate-in fade-in zoom-in-95 duration-150
            "
          >
            {/* Close icon */}
            <div className="flex justify-end">
              <button
                onClick={handleCancelDelete}
                disabled={isDeleting}
                className="text-gray-400 hover:text-gray-600 transition disabled:opacity-50"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Icon + Title */}
            <div className="flex flex-col items-center text-center -mt-2">
              <div
                className="
                  w-10 h-10
                  flex items-center justify-center
                  rounded-full
                  bg-red-50
                  text-red-600
                  mb-3
                "
              >
                <FiAlertTriangle size={18} />
              </div>

              <h2 className="text-sm font-semibold text-gray-800">
                Delete category?
              </h2>

              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-medium text-gray-700">
                  "{deleteTarget.name}"
                </span>
                ? You can activate it again later.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-5">
              <button
                onClick={handleCancelDelete}
                disabled={isDeleting}
                className="
                  flex-1
                  text-xs
                  font-medium
                  text-gray-700
                  bg-gray-100
                  hover:bg-gray-200
                  rounded-md
                  py-2
                  transition
                  disabled:opacity-50
                "
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="
                  flex-1
                  text-xs
                  font-medium
                  text-white
                  bg-red-600
                  hover:bg-red-700
                  rounded-md
                  py-2
                  transition
                  disabled:opacity-60
                  flex items-center justify-center gap-1.5
                "
              >
                {isDeleting ? (
                  <>
                    <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryList;