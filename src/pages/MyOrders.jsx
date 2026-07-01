import { useNavigate } from "react-router-dom";

const mockOrders = [
  {
    id: 1,
    skill_title: "Handmade Terracotta Jewellery",
    seller_name: "Anitha R",
    description: "I want a set of terracotta earrings in blue and gold color",
    budget: 400,
    deadline: "2026-07-05",
    status: "pending",
  },
  {
    id: 2,
    skill_title: "Hand Painted Tote Bags",
    seller_name: "Priya K",
    description: "A tote bag with a sunflower design, medium size, natural canvas color",
    budget: 350,
    deadline: "2026-07-06",
    status: "accepted",
  },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700" },
  accepted: { label: "Accepted", color: "bg-green-100 text-green-700" },
  rejected: { label: "Declined", color: "bg-red-100 text-red-600" },
  completed: { label: "Completed", color: "bg-blue-100 text-blue-700" },
};

export default function MyOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">My Orders</h2>
        <p className="text-gray-500 mb-6">Track your custom order requests</p>

        {mockOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <p className="text-4xl mb-4">📦</p>
            <p className="text-gray-500 mb-4">No orders yet</p>
            <button
              onClick={() => navigate("/skills")}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Browse Skill Marketplace
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {order.skill_title}
                    </h3>
                    <p className="text-sm text-gray-500">by {order.seller_name}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusConfig[order.status].color}`}>
                    {statusConfig[order.status].label}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-3">{order.description}</p>

                <div className="flex gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Budget: </span>
                    <span className="font-medium text-green-600">₹{order.budget}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Needed by: </span>
                    <span className="font-medium text-gray-700">
                      {new Date(order.deadline).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-xs text-gray-300 mt-8">
          Showing sample data — live orders coming soon
        </p>
      </div>
    </div>
  );
}