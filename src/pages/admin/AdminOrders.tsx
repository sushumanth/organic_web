// ============================================================================
// Admin Orders Page Component
// ============================================================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Eye, 
  Package, 
  Truck, 
  CheckCircle,
  X,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { toast } from 'sonner';

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  address: string;
}

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Mock orders data
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD001',
      customer: { name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43210' },
      items: [
        { name: 'Wild Forest Honey', quantity: 2, price: 450 },
        { name: 'A2 Desi Cow Ghee', quantity: 1, price: 1200 },
      ],
      total: 2100,
      status: 'delivered',
      date: '2024-01-15',
      address: '123 Green Valley, Bangalore, Karnataka - 560001',
    },
    {
      id: 'ORD002',
      customer: { name: 'Rahman Khan', email: 'rahman@example.com', phone: '+91 87654 32109' },
      items: [
        { name: 'Kashmir Saffron Honey', quantity: 1, price: 899 },
        { name: 'Mango Pickle (Avakaya)', quantity: 2, price: 320 },
        { name: 'Turmeric Powder', quantity: 1, price: 350 },
      ],
      total: 1889,
      status: 'processing',
      date: '2024-01-15',
      address: '456 Garden Road, Hyderabad, Telangana - 500001',
    },
    {
      id: 'ORD003',
      customer: { name: 'Lakshmi Devi', email: 'lakshmi@example.com', phone: '+91 76543 21098' },
      items: [
        { name: 'Foxtail Millet', quantity: 3, price: 180 },
        { name: 'Multi-Millet Flour', quantity: 2, price: 240 },
      ],
      total: 1020,
      status: 'shipped',
      date: '2024-01-14',
      address: '789 Farm Lane, Chennai, Tamil Nadu - 600001',
    },
    {
      id: 'ORD004',
      customer: { name: 'Arun Patel', email: 'arun@example.com', phone: '+91 65432 10987' },
      items: [
        { name: 'Garam Masala', quantity: 2, price: 320 },
        { name: 'Red Chili Powder', quantity: 1, price: 280 },
      ],
      total: 920,
      status: 'pending',
      date: '2024-01-14',
      address: '321 Spice Street, Ahmedabad, Gujarat - 380001',
    },
    {
      id: 'ORD005',
      customer: { name: 'Meera Krishnan', email: 'meera@example.com', phone: '+91 54321 09876' },
      items: [
        { name: 'Whole Spice Box', quantity: 1, price: 899 },
        { name: 'Tulsi Honey', quantity: 2, price: 380 },
        { name: 'Lemon Pickle', quantity: 1, price: 280 },
      ],
      total: 1939,
      status: 'delivered',
      date: '2024-01-13',
      address: '654 Organic Way, Kochi, Kerala - 682001',
    },
  ]);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500/20 text-green-400';
      case 'shipped': return 'bg-blue-500/20 text-blue-400';
      case 'processing': return 'bg-yellow-500/20 text-yellow-400';
      case 'pending': return 'bg-orange-500/20 text-orange-400';
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'shipped': return Truck;
      case 'processing': return Package;
      case 'pending': return Package;
      default: return Package;
    }
  };

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast.success(`Order ${orderId} status updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5DC]">Orders</h1>
        <p className="text-[#8FBC8F]">Manage and track customer orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1a3a25] border border-[#2d5a2d] rounded-xl pl-12 pr-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-[#1a3a25] border border-[#2d5a2d] rounded-xl pl-12 pr-10 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227] cursor-pointer min-w-[160px]"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#1a3a25] rounded-xl border border-[#2d5a2d] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D2818]">
              <tr>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Order ID</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Customer</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Date</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Total</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Status</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <tr key={order.id} className="border-t border-[#2d5a2d]">
                    <td className="px-6 py-4 text-[#F5F5DC] font-mono">{order.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-[#F5F5DC] font-medium">{order.customer.name}</p>
                        <p className="text-[#8FBC8F] text-sm">{order.customer.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#8FBC8F]">{order.date}</td>
                    <td className="px-6 py-4 text-[#C9A227] font-medium">
                      ₹{order.total.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="w-8 h-8 flex items-center justify-center text-[#8FBC8F] hover:text-[#C9A227] hover:bg-[#C9A227]/10 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#8FBC8F]">No orders found</p>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a3a25] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[#2d5a2d]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#2d5a2d]">
              <div>
                <h2 className="text-xl font-semibold text-[#F5F5DC]">Order {selectedOrder.id}</h2>
                <p className="text-[#8FBC8F] text-sm flex items-center gap-1 mt-1">
                  <Calendar className="w-4 h-4" />
                  {selectedOrder.date}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Status Update */}
              <div className="bg-[#0D2818] rounded-xl p-4">
                <label className="block text-[#8FBC8F] text-sm mb-2">Update Status</label>
                <div className="flex flex-wrap gap-2">
                  {(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(selectedOrder.id, status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                        selectedOrder.status === status
                          ? 'bg-[#C9A227] text-[#0D2818]'
                          : 'bg-[#1a3a25] text-[#8FBC8F] hover:text-[#F5F5DC]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Info */}
              <div>
                <h3 className="text-[#F5F5DC] font-semibold mb-3">Customer Information</h3>
                <div className="bg-[#0D2818] rounded-xl p-4 space-y-2">
                  <p className="text-[#F5F5DC] font-medium">{selectedOrder.customer.name}</p>
                  <p className="text-[#8FBC8F] text-sm flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {selectedOrder.customer.email}
                  </p>
                  <p className="text-[#8FBC8F] text-sm flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {selectedOrder.customer.phone}
                  </p>
                  <p className="text-[#8FBC8F] text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {selectedOrder.address}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="text-[#F5F5DC] font-semibold mb-3">Order Items</h3>
                <div className="bg-[#0D2818] rounded-xl overflow-hidden">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border-b border-[#2d5a2d] last:border-b-0"
                    >
                      <div>
                        <p className="text-[#F5F5DC]">{item.name}</p>
                        <p className="text-[#8FBC8F] text-sm">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-[#C9A227] font-medium">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Total */}
              <div className="flex items-center justify-between pt-4 border-t border-[#2d5a2d]">
                <span className="text-[#8FBC8F]">Total Amount</span>
                <span className="text-2xl font-bold text-[#C9A227]">
                  ₹{selectedOrder.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
