import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const roleLabels = {
  browser: { label: "Browser", emoji: "👀" },
  seller: { label: "Seller / Creator", emoji: "🛍️" },
  repair_person: { label: "Repair Person", emoji: "🔧" },
};

const secondaryRoleOptions = {
  browser: ["seller", "repair_person"],
  seller: ["repair_person"],
  repair_person: ["seller"],
};

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    secondary_role: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showRoleModal, setShowRoleModal] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/api/auth/profile");
      const u = res.data.user;
      setForm({
        name: u.name,
        phone: u.phone || "",
        secondary_role: u.secondary_role || "",
      });
    } catch (err) {
      console.error("Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const res = await API.put("/api/auth/profile", form);
      updateUser(res.data.user);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleAddRole = async (role) => {
    setError("");
    try {
      const res = await API.put("/api/auth/profile", {
        ...form,
        secondary_role: role,
      });
      updateUser(res.data.user);
      setForm({ ...form, secondary_role: role });
      setShowRoleModal(false);
      setMessage(`${roleLabels[role].label} role added successfully!`);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">Loading profile...</p>
      </div>
    );
  }

  const availableSecondaryRoles = secondaryRoleOptions[user?.role] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      

      <div className="max-w-xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">My Profile</h2>
        <p className="text-gray-500 mb-6">Manage your account details</p>

        {/* Role Cards */}
        <div className="bg-white rounded-2xl shadow p-5 mb-6">
          <p className="text-sm font-medium text-gray-500 mb-3">Your Roles</p>
          <div className="flex gap-3 flex-wrap">
            {/* Primary role */}
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-2">
              <span>{roleLabels[user?.role]?.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-green-700">
                  {roleLabels[user?.role]?.label}
                </p>
                <p className="text-xs text-green-500">Primary role</p>
              </div>
            </div>

            {/* Secondary role if exists */}
            {form.secondary_role && (
              <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-xl px-4 py-2">
                <span>{roleLabels[form.secondary_role]?.emoji}</span>
                <div>
                  <p className="text-sm font-semibold text-purple-700">
                    {roleLabels[form.secondary_role]?.label}
                  </p>
                  <p className="text-xs text-purple-500">Secondary role</p>
                </div>
              </div>
            )}

            {/* Add role button */}
            {!form.secondary_role && availableSecondaryRoles.length > 0 && (
              <button
                onClick={() => setShowRoleModal(true)}
                className="flex items-center gap-2 border-2 border-dashed border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-500 hover:border-green-400 hover:text-green-600 transition"
              >
                + Add a role
              </button>
            )}
          </div>
        </div>

        {/* Add Role Modal */}
        {showRoleModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-1">Add a Role</h3>
              <p className="text-gray-500 text-sm mb-4">
                You can take on an additional role in SkillCycle
              </p>
              <div className="space-y-3">
                {availableSecondaryRoles.map((role) => (
                  <button
                    key={role}
                    onClick={() => handleAddRole(role)}
                    className="w-full text-left border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 rounded-xl p-4 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{roleLabels[role].emoji}</span>
                      <p className="font-semibold text-gray-800">
                        {roleLabels[role].label}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowRoleModal(false)}
                className="w-full mt-4 text-sm text-gray-400 hover:text-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Profile Form */}
        <form onSubmit={handleSave} className="bg-white rounded-2xl shadow p-6 space-y-4">
          {message && (
            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={user?.email}
              disabled
              className="w-full border border-gray-200 rounded-lg px-4 py-2 bg-gray-50 text-gray-400 cursor-not-allowed"
            />
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="10-digit number"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>

        {/* Account Info */}
        <div className="bg-white rounded-2xl shadow p-5 mt-4">
          <p className="text-sm font-medium text-gray-500 mb-3">Account Info</p>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Member since</span>
              <span className="font-medium">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Account ID</span>
              <span className="font-medium text-gray-400">#{user?.id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}