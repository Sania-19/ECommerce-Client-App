import React from "react";
import {
  FiBox,
  FiShoppingCart,
  FiUsers,
  FiDollarSign,
  FiArrowUpRight,
} from "react-icons/fi";


const AdminDashboard = () => {


  const stats = [

    {
      title:"Total Products",
      value:"245",
      icon:<FiBox />,
      change:"+12%"
    },

    {
      title:"Total Orders",
      value:"1280",
      icon:<FiShoppingCart />,
      change:"+8%"
    },

    {
      title:"Customers",
      value:"860",
      icon:<FiUsers />,
      change:"+15%"
    },

    {
      title:"Revenue",
      value:"₹85,400",
      icon:<FiDollarSign />,
      change:"+20%"
    }

  ];



  const recentOrders = [

    {
      id:"#1024",
      customer:"Ali Khan",
      product:"iPhone 15",
      amount:"₹70,000",
      status:"Completed"
    },

    {
      id:"#1025",
      customer:"Sara Ahmed",
      product:"Laptop",
      amount:"₹55,000",
      status:"Pending"
    },

    {
      id:"#1026",
      customer:"John Doe",
      product:"Headphones",
      amount:"₹4,000",
      status:"Processing"
    }

  ];



  return (

    <div className="space-y-6">


      {/* Page Heading */}

      <div>

        <h1 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Welcome back! Here's your store overview.
        </p>

      </div>




      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">


        {
          stats.map((item,index)=>(


            <div

            key={index}

            className="
            bg-white
            rounded-xl
            p-5
            shadow-sm
            border
            border-gray-100
            hover:shadow-md
            transition
            "

            >


              <div className="flex justify-between items-center">


                <div

                className="
                w-10
                h-10
                rounded-lg
                bg-[#1F4D3A]
                text-white
                flex
                items-center
                justify-center
                text-lg
                "

                >

                  {item.icon}

                </div>


                <span className="text-xs text-green-600 flex items-center gap-1">

                  {item.change}

                  <FiArrowUpRight />

                </span>


              </div>



              <div className="mt-4">

                <p className="text-xs text-gray-500">

                  {item.title}

                </p>


                <h2 className="text-xl font-semibold text-gray-800 mt-1">

                  {item.value}

                </h2>


              </div>


            </div>


          ))
        }


      </div>





      {/* Recent Orders */}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">


        <div className="flex justify-between items-center mb-4">


          <h2 className="text-sm font-semibold text-gray-800">

            Recent Orders

          </h2>


          <button className="text-xs text-[#1F4D3A] hover:underline">

            View All

          </button>


        </div>




        <div className="overflow-x-auto">


          <table className="w-full text-sm">


            <thead>

              <tr className="text-left text-xs text-gray-400 border-b">

                <th className="pb-3">
                  Order ID
                </th>

                <th>
                  Customer
                </th>

                <th>
                  Product
                </th>

                <th>
                  Amount
                </th>

                <th>
                  Status
                </th>

              </tr>

            </thead>




            <tbody>


              {
                recentOrders.map((order,index)=>(


                  <tr

                  key={index}

                  className="border-b last:border-none"

                  >


                    <td className="py-3 text-xs">
                      {order.id}
                    </td>


                    <td className="text-xs">
                      {order.customer}
                    </td>


                    <td className="text-xs">
                      {order.product}
                    </td>


                    <td className="text-xs font-medium">
                      {order.amount}
                    </td>



                    <td>


                      <span

                      className="
                      text-xs
                      px-3
                      py-1
                      rounded-full
                      bg-green-50
                      text-[#1F4D3A]
                      "

                      >

                        {order.status}

                      </span>


                    </td>


                  </tr>


                ))
              }


            </tbody>


          </table>


        </div>


      </div>





      {/* Quick Actions */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">


        <button

        className="
        bg-[#1F4D3A]
        text-white
        rounded-xl
        py-3
        text-sm
        hover:bg-[#16382b]
        transition
        "

        >

          + Add Product

        </button>



        <button

        className="
        bg-white
        border
        border-gray-200
        rounded-xl
        py-3
        text-sm
        hover:bg-gray-50
        "

        >

          Manage Orders

        </button>




        <button

        className="
        bg-white
        border
        border-gray-200
        rounded-xl
        py-3
        text-sm
        hover:bg-gray-50
        "

        >

          View Customers

        </button>


      </div>



    </div>

  );

};


export default AdminDashboard;