import React, { useEffect, useState } from "react";
import {
  FiMail,
  FiPhone,
  FiAlertCircle,
  FiLoader,
  FiArrowLeft,
} from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import { getUserById, updateUser } from "../../services/user-service";
import toast from "react-hot-toast";

const UpdateAdmin = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        setLoading(true);
        const res = await getUserById(id);
        const data = res.data?.data ?? res.data;
        setAdmin(data);
        setEmail(data?.email ?? "");
        setPhoneNo(data?.phoneNo ?? "");
      } catch (err) {
        setError("Couldn't load admin details. Try refreshing.");
      } finally {
        setLoading(false);
      }
    };
    fetchAdmin();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError(null);
    setSaving(true);

    try {
      await updateUser({ email, phoneNo }, id);
      toast.success("Admin Updated Successfully")
      navigate("/admin/adminList");
    } catch (err) {
      setSaveError("Couldn't save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-sm text-gray-400">
        Loading admin…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 flex flex-col items-center gap-2 text-center">
        <FiAlertCircle className="text-2xl text-red-400" />
        <p className="text-sm text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FiArrowLeft className="text-lg" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Update Admin</h1>
      </div>

      {/* Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-full bg-[#1F4D3A]/10 text-[#1F4D3A] flex items-center justify-center font-semibold text-sm shrink-0">
            {admin?.email?.[0]?.toUpperCase() ?? "A"}
          </div>
          <div className="text-sm text-gray-500">Editing admin details</div>
        </div>

        {saveError && (
          <div className="mb-5 flex items-center gap-2 text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2.5">
            <FiAlertCircle className="text-base shrink-0" />
            {saveError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Email
            </label>
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-[#1F4D3A] transition-colors">
              <FiMail className="text-gray-400 text-sm shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full text-sm text-gray-700 outline-none"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Phone Number
            </label>
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-[#1F4D3A] transition-colors">
              <FiPhone className="text-gray-400 text-sm shrink-0" />
              <input
                type="tel"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                placeholder="Enter phone number"
                className="w-full text-sm text-gray-700 outline-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-5 mt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={saving}
              className="flex items-center gap-2 text-gray-600 text-sm font-medium
               px-4 py-2.5 rounded-lg border border-gray-200
               hover:bg-gray-50 hover:text-gray-800 transition-colors
               disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 bg-[#1F4D3A] text-white text-sm font-medium
               px-5 py-2.5 rounded-lg hover:bg-[#16382b] transition-colors
               disabled:opacity-60 disabled:cursor-not-allowed min-w-[130px]"
            >
              {saving && <FiLoader className="animate-spin text-sm" />}
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateAdmin;
