import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiCalendar, FiTag } from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import { formatDate } from "../../utils/date-format";
import { getCategoryById } from "../../services/category-service";

const CategoryDetails = () => {
  const { catId } = useParams();

  const navigate = useNavigate();

  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCategory = async () => {
    try {
      const response = await getCategoryById(catId);

      console.log("Category Details Response", response.data);

      setCategory(response.data?.data || response.data);
    } catch (error) {
      console.log("Category Details Error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategory();
  }, [catId]);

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
        Loading category details...
      </div>
    );
  }

  if (!category) {
    return (
      <div
        className="
        text-center
        mt-10
        text-sm
        text-gray-500
      "
      >
        Category not found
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
            Category Details
          </h1>

          <p
            className="
            text-xs
            text-gray-500
            mt-1
          "
          >
            View category information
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

      {/* DETAILS CARD */}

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
        {/* TITLE */}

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
              {category.name}
            </h2>

            {category.isActive ? (
              <span
                className="
                inline-block
                mt-1
                px-3
                py-1
                rounded-full
                bg-green-50
                text-[#1F4D3A]
                text-[11px]
                font-medium
              "
              >
                Active
              </span>
            ) : (
              <span
                className="
                inline-block
                mt-1
                px-3
                py-1
                rounded-full
                bg-gray-100
                text-gray-500
                text-[11px]
                font-medium
              "
              >
                Inactive
              </span>
            )}
          </div>
        </div>

        {/* INFORMATION */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-4
        "
        >
          {/* NAME */}

          <div
            className="
            bg-gray-50
            rounded-md
            p-4
          "
          >
            <p
              className="
              text-[11px]
              text-gray-500
              uppercase
            "
            >
              Category Name
            </p>

            <p
              className="
              text-sm
              font-medium
              text-gray-700
              mt-1
            "
            >
              {category.name}
            </p>
          </div>

          {/* DATE */}

          <div
            className="
            bg-gray-50
            rounded-md
            p-4
          "
          >
            <div
              className="
              flex
              items-center
              gap-2
            "
            >
              <FiCalendar size={13} className="text-[#1F4D3A]" />

              <p
                className="
                text-[11px]
                text-gray-500
                uppercase
              "
              >
                Created On
              </p>
            </div>

            <p
              className="
                    text-sm
                    font-medium
                    text-gray-700
                    mt-1"
            >
              {formatDate(category.createdOn)}
            </p>
          </div>

          {/* DESCRIPTION */}

          <div
            className="
            bg-gray-50
            rounded-md
            p-4
            md:col-span-2
          "
          >
            <p
              className="
              text-[11px]
              text-gray-500
              uppercase
            "
            >
              Description
            </p>

            <p
              className="
              text-sm
              text-gray-700
              mt-1
            "
            >
              {category.description || "No description available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
