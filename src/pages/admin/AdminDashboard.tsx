// ============================================================================
// Admin Dashboard Component
// ============================================================================
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Users, 
  Package, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { products } from '../../data/products';

export default function AdminDashboard() {
  // Mock stats - in real app, these would come from API
  const stats = [
    {
      title: 'Total Orders',
      value: '1,234',
      change: '+12.5%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Revenue',
      value: '₹4,56,789',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: 'Total Products',
      value: products.length.toString(),
      change: '+3',
      trend: 'up',
      icon: Package,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Customers',
      value: '892',
      change: '+5.4%',
      trend: 'up',
      icon: Users,
      color: 'bg-orange-500',
    },
  ];

  const recentOrders = [
    { id: 'ORD001', customer: 'Priya Sharma', total: 1250, status: 'delivered', date: '2024-01-15' },
    { id: 'ORD002', customer: 'Rahman Khan', total: 2899, status: 'processing', date: '2024-01-15' },
    { id: 'ORD003', customer: 'Lakshmi Devi', total: 650, status: 'shipped', date: '2024-01-14' },
    { id: 'ORD004', customer: 'Arun Patel', total: 1899, status: 'pending', date: '2024-01-14' },
    { id: 'ORD005', customer: 'Meera Krishnan', total: 3400, status: 'delivered', date: '2024-01-13' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500/20 text-green-400';
      case 'shipped': return 'bg-blue-500/20 text-blue-400';
      case 'processing': return 'bg-yellow-500/20 text-yellow-400';
      case 'pending': return 'bg-orange-500/20 text-orange-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5DC]">Dashboard</h1>
        <p className="text-[#8FBC8F]">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1a3a25] rounded-xl p-6 border border-[#2d5a2d]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#8FBC8F] text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-[#F5F5DC] mt-1">{stat.value}</p>
                </div>
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-4">
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="w-4 h-4 text-green-400" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-red-400" />
                )}
                <span className={stat.trend === 'up' ? 'text-green-400 text-sm' : 'text-red-400 text-sm'}>
                  {stat.change}
                </span>
                <span className="text-[#8FBC8F] text-sm">vs last month</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#1a3a25] rounded-xl border border-[#2d5a2d] overflow-hidden"
      >
        <div className="p-6 border-b border-[#2d5a2d] flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#F5F5DC]">Recent Orders</h2>
          <a href="/admin/orders" className="text-[#C9A227] text-sm hover:underline">
            View All
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D2818]">
              <tr>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Order ID</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Customer</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Date</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Total</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#2d5a2d]">
                  <td className="px-6 py-4 text-[#F5F5DC] font-mono">{order.id}</td>
                  <td className="px-6 py-4 text-[#F5F5DC]">{order.customer}</td>
                  <td className="px-6 py-4 text-[#8FBC8F]">{order.date}</td>
                  <td className="px-6 py-4 text-[#C9A227] font-medium">
                    ₹{order.total.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <a
          href="/admin/products"
          className="bg-[#1a3a25] rounded-xl p-6 border border-[#2d5a2d] hover:border-[#C9A227] transition-colors group"
        >
          <Package className="w-8 h-8 text-[#C9A227] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-[#F5F5DC] font-semibold mb-1">Manage Products</h3>
          <p className="text-[#8FBC8F] text-sm">Add, edit, or remove products</p>
        </a>
        <a
          href="/admin/orders"
          className="bg-[#1a3a25] rounded-xl p-6 border border-[#2d5a2d] hover:border-[#C9A227] transition-colors group"
        >
          <ShoppingBag className="w-8 h-8 text-[#C9A227] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-[#F5F5DC] font-semibold mb-1">Manage Orders</h3>
          <p className="text-[#8FBC8F] text-sm">View and update order status</p>
        </a>
        <div className="bg-[#1a3a25] rounded-xl p-6 border border-[#2d5a2d]">
          <Users className="w-8 h-8 text-[#C9A227] mb-4" />
          <h3 className="text-[#F5F5DC] font-semibold mb-1">Total Customers</h3>
          <p className="text-[#8FBC8F] text-sm">892 registered customers</p>
        </div>
      </motion.div>
    </div>
  );
}
