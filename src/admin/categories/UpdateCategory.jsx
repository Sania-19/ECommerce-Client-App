import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiUpload, FiTag } from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import {
  getCategoryById,
  updateCategory,
} from "../../services/category-service";
import { BASE_URL } from "../../constants/app-urls";

const UpdateCategory = () => {
  const { catId } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [category, setCategory] = useState({
    name: "",
    description: "",
    file: null,
  });

  const [preview, setPreview] = useState(null);

  const loadCategory = async () => {
    try {
      const response = await getCategoryById(catId);

      const data = response.data?.data || response.data;

      setCategory({
        name: data.name || "",

        description: data.description || "",

        file: null,
      });

      if (data.filePath) {
        setPreview(BASE_URL + data.filePath);
      }
    } catch (error) {
      console.log("Load Category Error", error);

      toast.error("Unable to load category image");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategory();
  }, [catId]);

  const handleChange = (e) => {
    setCategory({
      ...category,

      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setCategory({
      ...category,

      file: file,
    });

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const formData = new FormData();

      formData.append("Name", category.name);

      formData.append("Description", category.description);

      if (category.file) {
        formData.append("File", category.file);
      }
      console.log("form", formData);
      const res = await updateCategory(formData, catId);
      console.log("success", res);
      toast.success("Category updated successfully");

      navigate(-1);
    } catch (error) {
      console.log("Update Category Error", error);

      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        className="
        flex
        justify-center
        items-center
        h-60
        text-xs
        text-gray-500
      "
      >
        Loading category...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* HEADER */}

      <div
        className="
        flex
        justify-between
        items-center
        "
      >
        <div>
          <h1
            className="
            text-lg
            font-semibold
            text-gray-800
            "
          >
            Edit Category
          </h1>

          <p
            className="
            text-xs
            text-gray-500
            mt-1
            "
          >
            Update category information
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="
          flex
          items-center
          gap-2
          bg-[#1F4D3A]
          hover:bg-[#17392b]
          text-white
          text-xs
          px-4
          py-2
          rounded-md
          transition
          "
        >
          <FiArrowLeft size={14} />
          Back
        </button>
      </div>

      {/* CARD */}

      <div
        className="
        bg-white
        border
        border-gray-200
        rounded-lg
        shadow-sm
        p-6
        max-w-3xl
        "
      >
        <div
          className="
          flex
          items-center
          gap-4
          mb-6
          "
        >
          <div
            className="
            w-12
            h-12
            rounded-full
            flex
            items-center
            justify-center
            bg-[#1F4D3A]/10
            text-[#1F4D3A]
            "
          >
            <FiTag size={22} />
          </div>

          <div>
            <h2
              className="
              text-base
              font-semibold
              text-gray-800
              "
            >
              Update Category
            </h2>

            <p
              className="
              text-xs
              text-gray-500
              "
            >
              Modify details and save changes
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAME */}
          <div>
            <label
              className="
              text-xs
              text-gray-600
              "
            >
              Category Name
            </label>

            <input
              type="text"
              name="name"
              value={category.name}
              onChange={handleChange}
              className="
              mt-2
              w-full
              border
              rounded-md
              px-3
              py-2
              text-sm
              outline-none
              focus:ring-2
              focus:ring-[#1F4D3A]
              "
            />
          </div>

          {/* DESCRIPTION */}

          <div>
            <label
              className="
              text-xs
              text-gray-600
              "
            >
              Description
            </label>

            <textarea
              name="description"
              value={category.description}
              onChange={handleChange}
              rows="4"
              className="
              mt-2
              w-full
              border
              rounded-md
              px-3
              py-2
              text-sm
              resize-none
              outline-none
              focus:ring-2
              focus:ring-[#1F4D3A]
              "
            />
          </div>

          {/* IMAGE */}

          <div>
            <label
              className="
                    text-xs
                    text-gray-600"
            >
              Category Image
            </label>

            <div
              className="
                      mt-3
                      flex
                      flex-col
                      items-center
                      justify-center"
            >
              {preview && (
                <img
                  src={preview}
                  className="
                        w-32
                        h-32
                        rounded-md
                        object-cover
                        border"
                  alt="category"
                />
              )}

              <label
                className="
                        mt-4
                        inline-flex
                        items-center
                        gap-2
                        bg-[#1F4D3A]
                        text-white
                        px-4
                        py-2
                        rounded-md
                        text-xs
                        cursor-pointer
                        hover:bg-[#17392b]"
              >
                <FiUpload size={14} />
                Change Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </div>

          <button
            disabled={saving}
            className="
            w-full
            bg-[#1F4D3A]
            hover:bg-[#17392b]
            text-white
            py-2.5
            rounded-md
            text-xs
            font-medium
            transition
            "
          >
            {saving ? "Updating..." : "Update Category"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateCategory;
