import React, { useEffect, useState } from "react";
import {
  FiShield,
  FiMail,
  FiPhone,
  FiUserPlus,
  FiAlertCircle,
  FiLoader,
  FiEdit2,
} from "react-icons/fi";
import { getUsersByRoles, updateUserStatus } from "../../services/user-service";
import { userRoles } from "../../constants/user-roles";
import { useNavigate } from "react-router";
import {
  ROLE_STYLES,
  STATUS_STYLES,
  STATUS_OPTIONS,
} from "../../constants/badge-styles";

const AdminList = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [statusError, setStatusError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        setLoading(true);
        const res = await getUsersByRoles([
          userRoles.admin,
          userRoles.superAdmin,
        ]);
        setAdmins(res.data?.data ?? res.data ?? []);
      } catch (err) {
        setError("Couldn't load admins. Try refreshing.");
      } finally {
        setLoading(false);
      }
    };
    fetchAdmins();
  }, []);

  const handleStatusChange = async (admin, newStatus) => {
    if (newStatus === admin.userStatus) return;

    const previousStatus = admin.userStatus;
    setStatusError(null);
    setUpdatingId(admin.id);

    setAdmins((prev) =>
      prev.map((a) =>
        a.id === admin.id ? { ...a, userStatus: newStatus } : a,
      ),
    );

    try {
      await updateUserStatus(newStatus, admin.id);
    } catch (err) {
      setAdmins((prev) =>
        prev.map((a) =>
          a.id === admin.id ? { ...a, userStatus: previousStatus } : a,
        ),
      );
      setStatusError(`Couldn't update status for ${admin.email}.`);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Admin Management
          </h1>
        </div>

        <button
          onClick={() => navigate("/admin/createAdmin")}
          className="flex items-center gap-2 bg-[#1F4D3A] text-white text-sm font-medium
                     px-4 py-2.5 rounded-lg hover:bg-[#16382b] transition-colors"
        >
          <FiUserPlus className="text-base" />
          Add Admin
        </button>
      </div>

      {statusError && (
        <div className="mb-4 flex items-center gap-2 text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2.5">
          <FiAlertCircle className="text-base shrink-0" />
          {statusError}
        </div>
      )}

      {/* Content card */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">
            Loading admins…
          </div>
        ) : error ? (
          <div className="p-10 flex flex-col items-center gap-2 text-center">
            <FiAlertCircle className="text-2xl text-red-400" />
            <p className="text-sm text-gray-500">{error}</p>
          </div>
        ) : admins.length === 0 ? (
          <div className="p-10 flex flex-col items-center gap-2 text-center">
            <FiShield className="text-2xl text-gray-300" />
            <p className="text-sm text-gray-500">
              No admins yet. Add one to get started.
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                <th className="text-left font-medium px-6 py-3">Admin</th>
                <th className="text-left font-medium px-6 py-3">Role</th>
                <th className="text-left font-medium px-6 py-3">Phone</th>
                <th className="text-left font-medium px-6 py-3">Status</th>
                <th className="text-right font-medium px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admins.map((admin) => (
                <tr
                  key={admin.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full bg-[#1F4D3A]/10 text-[#1F4D3A]
                                      flex items-center justify-center font-semibold text-xs shrink-0"
                      >
                        {admin.email?.[0]?.toUpperCase() ?? "A"}
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <FiMail className="text-gray-400 text-sm" />
                        {admin.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        ROLE_STYLES[admin.userRole] ?? ROLE_STYLES.Admin
                      }`}
                    >
                      {admin.userRole === userRoles.superAdmin
                        ? "Super Admin"
                        : "Admin"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <FiPhone className="text-gray-400 text-sm" />
                      {admin.phoneNo || "—"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2">
                      <select
                        value={admin.userStatus ?? "Active"}
                        disabled={updatingId === admin.id}
                        onChange={(e) =>
                          handleStatusChange(admin, e.target.value)
                        }
                        className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 outline-none cursor-pointer
                          disabled:opacity-60 disabled:cursor-not-allowed
                          ${
                            STATUS_STYLES[admin.userStatus] ??
                            STATUS_STYLES.Inactive
                          }`}
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      {updatingId === admin.id && (
                        <FiLoader className="animate-spin text-gray-400 text-sm" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => navigate(`/admin/admins/update/${admin.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                                 text-sm font-medium text-gray-500
                                 hover:text-[#1F4D3A] hover:bg-[#1F4D3A]/10
                                 transition-colors"
                    >
                      <FiEdit2 className="text-sm shrink-0" />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminList;
