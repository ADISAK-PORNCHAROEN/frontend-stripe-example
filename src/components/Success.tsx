import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

export default function Success() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("id");
  const [loading, setLoading] = useState(true);
  const [orderStatus, setOrderStatus] = useState(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError("ไม่พบรหัสอ้างอิงคำสั่งซื้อ");
      setLoading(false);
      return;
    }

    const checkOrderStatus = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/order/${orderId}`
        );

        if (response.data) {
          setOrderStatus(response.data.status);
        }
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("ไม่สามารถดึงข้อมูลคำสั่งซื้อได้ หรือรหัสไม่ถูกต้อง");
      } finally {
        setLoading(false);
      }
    };

    checkOrderStatus();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <p className="text-gray-600">กำลังตรวจสอบสถานะการชำระเงิน...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            เกิดข้อผิดพลาด
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link to="/" className="text-indigo-600 hover:underline">
            กลับหน้าหลัก
          </Link>
        </div>
      </div>
    );
  }

  if (orderStatus === "complete") {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
              <svg
                className="h-10 w-10 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mb-8">
              ขอบคุณสำหรับการสั่งซื้อ การชำระเงินเสร็จสมบูรณ์
            </p>

            <div className="bg-gray-50 rounded-md p-4 mb-8 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Order ID</p>
              <p className="text-xs font-mono text-gray-900 break-all">
                {orderId}
              </p>
            </div>

            <Link
              to="/"
              className="w-full block py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center max-w-md">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 mb-6">
          <svg
            className="h-8 w-8 text-yellow-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2">
          กำลังประมวลผลการชำระเงิน
        </h2>
        <p className="text-gray-600 mb-4">
          สถานะปัจจุบัน:{" "}
          <span className="font-semibold text-yellow-600 uppercase">
            {orderStatus}
          </span>
        </p>
        <p className="text-sm text-gray-500 mb-6">
          หากคุณเพิ่งชำระเงิน ระบบอาจใช้เวลาสักครู่ในการอัปเดตข้อมูลจากธนาคาร
        </p>

        <button
          onClick={() => window.location.reload()}
          className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          รีเฟรชหน้านี้
        </button>
      </div>
    </div>
  );
}
