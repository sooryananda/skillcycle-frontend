import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const roleLabels = {
  browser: {
    label: "Browser",
    emoji: "👀",
    desc: "Explore the Sunday market, browse listings, and discover local sellers.",
  },
  seller: {
    label: "Seller / Creator",
    emoji: "🛍️",
    desc: "List pre-loved items, handmade products, or creative work.",
  },
  repair_person: {
    label: "Skill & Service Creator",
    emoji: "🎯",
    desc: "Paint, repair, cook, tutor, garden, and more — create a profile for the work you want to do! Take our personality test/assessment to help decide what you want to do.",
  },
};

const secondaryRoleOptions = {
  browser: ["seller", "repair_person"],
  seller: ["repair_person", "browser"],
  repair_person: ["seller", "browser"],
};

export default function Profile() {
  const { user, updateUser, switchActiveRole } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    alt_phone: "",
    secondary_role: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showRoleModal, setShowRoleModal] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/api/auth/profile");
      const u = res.data.user;
      setForm({
        name: u.name,
        phone: u.phone || "",
        alt_phone: u.alt_phone || "",
        secondary_role: u.secondary_role || "",
      });
    } catch {
      console.error("Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const [modalError, setModalError] = useState("");

  const handleAddRole = async (role) => {
    setModalError("");
    try {
      const res = await API.put("/api/auth/profile", {
        ...form,
        secondary_role: role,
      });
      updateUser(res.data.user);
      setForm((f) => ({ ...f, secondary_role: role }));
      setShowRoleModal(false);
      // Switch to the newly added role immediately
      if (typeof switchActiveRole === "function") switchActiveRole(role);
      // Send them straight to discover page for personality assessment or create listing
      if (role === "repair_person") {
        navigate("/discover");
      } else if (role === "seller") {
        navigate("/listings/create");
      } else {
        setMessage(`${roleLabels[role]?.label || role} role added successfully!`);
      }
    } catch (err) {
      setModalError(err.response?.data?.error || "Could not add role. Please try again.");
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
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] px-4"
            onClick={(e) => { if (e.target === e.currentTarget) setShowRoleModal(false); }}
          >
            <div className="bg-white rounded-3xl shadow-2xl p-7 w-full max-w-md">
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-800">Unlock a New Role</h3>
                  <p className="text-gray-400 text-sm mt-0.5">Expand what you can do on SkillCycle</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRoleModal(false)}
                  className="text-gray-300 hover:text-gray-600 text-2xl leading-none cursor-pointer"
                >
                  ×
                </button>
              </div>
              <div className="space-y-3">
                {modalError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-xs font-semibold px-4 py-2.5 rounded-xl">
                    {modalError}
                  </div>
                )}
                {availableSecondaryRoles.map((role) => (
                  <button
                    type="button"
                    key={role}
                    onClick={() => handleAddRole(role)}
                    className="w-full text-left border-2 border-gray-200 hover:border-green-400 hover:bg-green-50/60 rounded-2xl p-4 transition-all group cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-green-200 flex items-center justify-center text-2xl shrink-0 transition">
                        {roleLabels[role].emoji}
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 group-hover:text-green-700 text-sm transition">
                          {roleLabels[role].label}
                        </p>
                        <p className="text-xs text-gray-400 leading-relaxed mt-0.5">
                          {roleLabels[role].desc}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowRoleModal(false)}
                className="w-full mt-5 py-2.5 text-sm font-bold text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition cursor-pointer"
              >
                Maybe later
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

          {/* Alt phone — only for sellers */}
          {user?.role === "seller" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alternative Phone Number
              </label>
              <p className="text-xs text-gray-400 mb-1">Shown to buyers as a backup contact method.</p>
              <input
                type="text"
                name="alt_phone"
                value={form.alt_phone}
                onChange={handleChange}
                className="w-full border border-green-200 bg-green-50/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Alternate 10-digit number"
              />
            </div>
          )}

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