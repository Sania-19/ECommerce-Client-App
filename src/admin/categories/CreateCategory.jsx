import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FiUpload, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { createCategory } from "../../services/category-service";


const CreateCategory = () => {


  const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState:{errors},
    reset
  } = useForm();



  const [preview, setPreview] = useState(null);



  const handleFileChange = (e)=>{

    const file = e.target.files[0];

    if(file){

      setPreview(URL.createObjectURL(file));

    }

  };




  const handleCreateCategory = async(data)=>{
       console.log('file data',data)
       console.log('data.file',data.file)
       console.log('data.file[0]',data.file?.[0])

    try{


      const formData = new FormData();


      formData.append("Name",data.name);

      formData.append(
        "Description",
        data.description || ""
      );


      formData.append(
        "File",
        data.file[0]
      );

       console.log(formData)
       for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

      const response = await createCategory(formData);

      console.log(response)
      console.log(
        "Create Category Response",
        response.data
      );


      toast.success("Category created successfully");


      reset();

      navigate("/admin/categoryList");


    }
    catch(error){

      console.log(
        "Create Category Error",
        error
      );

      toast.error("Something went wrong");

    }


  };




  return (

    <div className="max-w-3xl mx-auto space-y-6">



      {/* Header */}

      <div className="flex items-center gap-3">


        <button

        onClick={()=>navigate("/admin/categories")}

        className="
        p-2
        rounded-lg
        hover:bg-gray-100
        transition
        "

        >

          <FiArrowLeft/>

        </button>



        <div>


          <h1 className="text-xl font-semibold text-gray-800">

            Create Category

          </h1>


          <p className="text-xs text-gray-500">

            Add a new product category

          </p>


        </div>


      </div>





      {/* Form Card */}


      <div className="
      bg-white
      rounded-xl
      border
      border-gray-100
      shadow-sm
      p-6
      ">



        <form

        onSubmit={handleSubmit(handleCreateCategory)}

        className="space-y-5"

        >



          {/* Name */}


          <div>


            <label className="text-sm font-medium text-gray-700">

              Category Name

            </label>



            <input

            type="text"

            placeholder="Enter category name"

            className="
            mt-2
            w-full
            px-3
            py-2.5
            text-sm
            border
            rounded-lg
            outline-none
            focus:ring-2
            focus:ring-[#1F4D3A]
            "

            {...register(
              "name",
              {
                required:"Category name is required"
              }
            )}

            />



            {
              errors.name &&

              <p className="text-xs text-red-500 mt-1">

                {errors.name.message}

              </p>

            }


          </div>





          {/* Description */}


          <div>


            <label className="text-sm font-medium text-gray-700">

              Description

            </label>



            <textarea


            rows="4"

            placeholder="Enter category description"

            className="
            mt-2
            w-full
            px-3
            py-2.5
            text-sm
            border
            rounded-lg
            outline-none
            focus:ring-2
            focus:ring-[#1F4D3A]
            "

            {...register("description")}

            />


          </div>






          {/* File Upload */}


          <div>


            <label className="text-sm font-medium text-gray-700">

              Category Image

            </label>



            <label

            className="
            mt-2
            flex
            flex-col
            items-center
            justify-center
            h-40
            border-2
            border-dashed
            border-gray-300
            rounded-xl
            cursor-pointer
            hover:border-[#1F4D3A]
            transition
            "

            >



              {
                preview ?

                (

                  <img

                  src={preview}

                  alt="preview"

                  className="
                  h-32
                  w-32
                  object-cover
                  rounded-lg
                  "

                  />

                )

                :

                (

                  <>

                  <FiUpload className="text-2xl text-[#1F4D3A]"/>


                  <p className="text-xs text-gray-500 mt-2">

                    Upload category image

                  </p>


                  </>

                )

              }


<input
  type="file"
  accept="image/*"
  className="hidden"
  {...register("file", {
    required: "Image is required",
    onChange: (e) => {
      handleFileChange(e);
      console.log("Selected file:", e.target.files[0]);
    },
  })}
/>



            </label>




            {
              errors.file &&

              <p className="text-xs text-red-500 mt-1">

                {errors.file.message}

              </p>

            }


          </div>







          {/* Submit */}


          <button

          type="submit"

          className="
          w-full
          bg-[#1F4D3A]
          hover:bg-[#16382b]
          text-white
          text-sm
          py-3
          rounded-lg
          transition
          "

          >

            Create Category

          </button>




        </form>


      </div>


    </div>

  );

};


export default CreateCategory;