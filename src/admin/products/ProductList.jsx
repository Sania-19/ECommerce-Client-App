import React, { useEffect, useState } from "react";
import {
  FiPlus,
  FiEdit2,
  FiSearch,
  FiEye,
  FiTrash2,
  FiAlertTriangle,
  FiX,
  FiPackage,
  FiChevronDown,
} from "react-icons/fi";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { getAllProducts, deleteProduct } from "../../services/product-service";
import { getAllCategories } from "../../services/category-service";

// Mirror of backend Units enum — update values/labels to match
// ShopVerseECommercePlatform.Domain.Enum.Units exactly
const UNIT_LABELS = {
  0: "Piece",
  1: "Kg",
  2: "Litre",
  3: "Box",
  4: "Pack",
};

// Base URL products' CoverImagePath is relative to — adjust to your API/static host
const IMAGE_BASE_URL = "";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data.data || []);
    } catch (error) {
      console.log("Product Error", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategories(response.data || []);
    } catch (error) {
      console.log("Category Error", error);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const categoryNameById = (id) =>
    categories.find((c) => c.id === id)?.name || "Uncategorized";

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title?.toLowerCase().includes(search.toLowerCase()) ||
      product.brand?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleDeleteClick = (product) => {
    setDeleteTarget(product);
  };

  const handleCancelDelete = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setIsDeleting(true);
    try {
      await deleteProduct(deleteTarget.id);
      toast.success(`"${deleteTarget.title}" deleted successfully`);
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (error) {
      console.log("Delete Product Error", error);
      toast.error("Failed to delete product. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Products</h1>

          <p className="text-xs text-gray-500 mt-1">
            Manage and organize your product catalog
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/products/create")}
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
          Add Product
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
            gap-3
          "
        >
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Product List
          </span>

          <div className="flex items-center gap-2">
            {/* Category filter */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="
                  appearance-none
                  bg-gray-50
                  border
                  border-gray-200
                  rounded-md
                  pl-3
                  pr-8
                  py-2
                  text-xs
                  text-gray-700
                  outline-none
                  cursor-pointer
                  w-44
                "
              >
                <option value="all">All categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <FiChevronDown
                size={12}
                className="text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>

            {/* Search */}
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
                placeholder="Search by title or brand..."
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
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs text-gray-500">
            Loading products...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-10 text-center text-xs text-gray-500">
            No products found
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
                  <th className="text-left px-5 py-3 font-medium">Product</th>

                  <th className="text-left px-5 py-3 font-medium">Brand</th>

                  <th className="text-left px-5 py-3 font-medium">Category</th>

                  <th className="text-left px-5 py-3 font-medium">Unit</th>

                  <th className="text-left px-5 py-3 font-medium">Details</th>

                  <th className="text-center px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="
                          border-b
                          last:border-none
                          hover:bg-gray-50
                          transition
                        "
                  >
                    {/* PRODUCT (image + title) */}
                    <td className="px-5 py-3 text-left">
                      <div className="flex items-center gap-3">
                        <div
                          className="
                            w-10
                            h-10
                            rounded-md
                            border
                            border-gray-200
                            bg-gray-50
                            overflow-hidden
                            flex-shrink-0
                            flex
                            items-center
                            justify-center
                          "
                        >
                          {product.coverImagePath ? (
                            <img
                              src={`${IMAGE_BASE_URL}${product.coverImagePath}`}
                              alt={product.coverImageName || product.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <FiPackage size={14} className="text-gray-300" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-700 truncate max-w-[180px]">
                            {product.title}
                          </p>
                          <p className="text-xs text-gray-400 truncate max-w-[180px]">
                            {product.description}
                          </p>
                        </div>
                      </div>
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
                      {product.brand}
                    </td>

                    <td
                      className="
                            pl-2
                            pr-5
                            py-3
                            text-left"
                    >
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
                        {categoryNameById(product.categoryId)}
                      </span>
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
                      {UNIT_LABELS[product.units] ?? "—"}
                    </td>

                    {/* DETAILS */}
                    <td className="px-5 py-3 text-left">
                      <button
                        onClick={() => {
                          navigate(
                            `/admin/products/productDetails/${product.id}`,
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
                        {/* EDIT */}
                        <button
                          onClick={() =>
                            navigate(
                              `/admin/products/UpdateProduct/${product.id}`,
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
                          onClick={() => handleDeleteClick(product)}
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
                Delete product?
              </h2>

              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-medium text-gray-700">
                  "{deleteTarget.title}"
                </span>
                ? This action cannot be undone.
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

export default ProductList;
