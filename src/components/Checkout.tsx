import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import axios from "axios";

const mockProductData = {
  name: "หูฟังไร้สาย Premium (รุ่นทดสอบ)",
  price: 200,
  quantity: 1,
  imageUrl:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
};

type CheckoutInputs = {
  name: string;
  address: string;
};

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutInputs>();

  const totalAmount = mockProductData.price * mockProductData.quantity;

  const onSubmit: SubmitHandler<CheckoutInputs> = async (formData) => {
    setIsLoading(true);
    try {
      const payload = {
        user: {
          name: formData.name,
          address: formData.address,
        },
        product: {
          name: mockProductData.name,
          price: mockProductData.price,
          quantity: mockProductData.quantity,
        },
      };

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/order/checkout`,
        payload
      );

      if (response.data?.url) {
        window.location.href = response.data.url;
      } 
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("เกิดข้อผิดพลาดในการสั่งซื้อ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Confirm Your Order
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* --- คอลัมน์ซ้าย: ฟอร์มที่อยู่ (User Details) --- */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Customer Information
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name", { required: "กรุณากรอกชื่อ-นามสกุล" })}
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  placeholder="เช่น สมชาย ใจดี"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700"
                >
                  Shipping Address
                </label>
                <textarea
                  id="address"
                  rows={4}
                  {...register("address", {
                    required: "กรุณากรอกที่อยู่จัดส่ง",
                  })}
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.address ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                  placeholder="บ้านเลขที่, ถนน, แขวง/ตำบล..."
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="hidden md:block pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 transition duration-150 ease-in-out"
                >
                  {isLoading
                    ? "Processing..."
                    : `Pay ฿${totalAmount.toLocaleString()}`}
                </button>
              </div>
            </form>
          </div>

          {/* --- คอลัมน์ขวา: สรุปออเดอร์ (Order Summary) --- */}
          <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-8">
            <h2 className="text-xl font-semibold mb-6 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Order Summary
            </h2>

            <div className="flow-root">
              <ul className="-my-4 divide-y divide-gray-200">
                <li className="flex py-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img
                      src={mockProductData.imageUrl}
                      alt={mockProductData.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>{mockProductData.name}</h3>
                        <p className="ml-4">
                          ฿{mockProductData.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <p className="text-gray-500">
                        Qty {mockProductData.quantity}
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">
              <div className="flex justify-between text-base font-medium text-gray-900">
                <p>Total</p>
                <p>฿{totalAmount.toLocaleString()}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">
                Shipping and taxes calculated at checkout.
              </p>

              {/* ปุ่ม Submit สำหรับหน้าจอมือถือ */}
              <div className="md:hidden mt-6">
                <button
                  onClick={handleSubmit(onSubmit)}
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 transition duration-150 ease-in-out"
                >
                  {isLoading
                    ? "Processing..."
                    : `Pay ฿${totalAmount.toLocaleString()}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
