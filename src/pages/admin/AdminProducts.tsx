// ============================================================================
// Admin Products Page Component
// ============================================================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  Save,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { products, categories } from '../../data/products';
import type { Product } from '../../types';

export default function AdminProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productList, setProductList] = useState(products);

  const filteredProducts = productList.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProductList(prev => prev.filter(p => p.id !== productId));
      toast.success('Product deleted successfully');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct({ ...product });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct({
      id: '',
      name: '',
      slug: '',
      description: '',
      short_description: '',
      price: 0,
      category_id: categories[0].id,
      images: [''],
      stock: 0,
      weight: '',
      is_bestseller: false,
      is_featured: false,
      rating: 0,
      review_count: 0,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!editingProduct) return;

    if (!editingProduct.name || !editingProduct.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingProduct.id) {
      // Update existing product
      setProductList(prev =>
        prev.map(p => (p.id === editingProduct.id ? editingProduct : p))
      );
      toast.success('Product updated successfully');
    } else {
      // Add new product
      const newProduct = {
        ...editingProduct,
        id: Date.now().toString(),
        slug: editingProduct.name.toLowerCase().replace(/\s+/g, '-'),
      };
      setProductList(prev => [...prev, newProduct]);
      toast.success('Product added successfully');
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5DC]">Products</h1>
          <p className="text-[#8FBC8F]">Manage your product catalog</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1a3a25] border border-[#2d5a2d] rounded-xl pl-12 pr-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
        />
      </div>

      {/* Products Table */}
      <div className="bg-[#1a3a25] rounded-xl border border-[#2d5a2d] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D2818]">
              <tr>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Product</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Category</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Price</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Stock</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Status</th>
                <th className="text-left text-[#8FBC8F] text-sm font-medium px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-t border-[#2d5a2d]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#0D2818] rounded-lg overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop';
                          }}
                        />
                      </div>
                      <div>
                        <p className="text-[#F5F5DC] font-medium">{product.name}</p>
                        <p className="text-[#8FBC8F] text-sm">{product.weight}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#8FBC8F]">{product.category?.name}</td>
                  <td className="px-6 py-4 text-[#C9A227] font-medium">
                    ₹{product.price.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-[#F5F5DC]">{product.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {product.is_featured && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#C9A227]/20 text-[#C9A227]">
                          Featured
                        </span>
                      )}
                      {product.is_bestseller && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                          Bestseller
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="w-8 h-8 flex items-center justify-center text-[#8FBC8F] hover:text-[#C9A227] hover:bg-[#C9A227]/10 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="w-8 h-8 flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#8FBC8F]">No products found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a3a25] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[#2d5a2d]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#2d5a2d]">
              <h2 className="text-xl font-semibold text-[#F5F5DC]">
                {editingProduct.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-[#8FBC8F] hover:text-[#F5F5DC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                    placeholder="Enter product name"
                  />
                </div>
                <div>
                  <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                    Category *
                  </label>
                  <select
                    value={editingProduct.category_id}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, category_id: e.target.value } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, price: parseFloat(e.target.value) } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    value={editingProduct.original_price || ''}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, original_price: parseFloat(e.target.value) || undefined } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                    Stock *
                  </label>
                  <input
                    type="number"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, stock: parseInt(e.target.value) } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                  Weight
                </label>
                <input
                  type="text"
                  value={editingProduct.weight || ''}
                  onChange={(e) => setEditingProduct(prev => prev ? { ...prev, weight: e.target.value } : null)}
                  className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                  placeholder="e.g., 500g, 1kg"
                />
              </div>

              <div>
                <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                  Short Description
                </label>
                <input
                  type="text"
                  value={editingProduct.short_description || ''}
                  onChange={(e) => setEditingProduct(prev => prev ? { ...prev, short_description: e.target.value } : null)}
                  className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                  placeholder="Brief description of the product"
                />
              </div>

              <div>
                <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                  Full Description
                </label>
                <textarea
                  rows={4}
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct(prev => prev ? { ...prev, description: e.target.value } : null)}
                  className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg px-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227] resize-none"
                  placeholder="Detailed product description"
                />
              </div>

              <div>
                <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                  Image URL
                </label>
                <div className="relative">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
                  <input
                    type="text"
                    value={editingProduct.images[0] || ''}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, images: [e.target.value] } : null)}
                    className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg pl-12 pr-4 py-3 text-[#F5F5DC] focus:outline-none focus:border-[#C9A227]"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.is_featured}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, is_featured: e.target.checked } : null)}
                    className="w-4 h-4 accent-[#C9A227]"
                  />
                  <span className="text-[#F5F5DC]">Featured Product</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.is_bestseller}
                    onChange={(e) => setEditingProduct(prev => prev ? { ...prev, is_bestseller: e.target.checked } : null)}
                    className="w-4 h-4 accent-[#C9A227]"
                  />
                  <span className="text-[#F5F5DC]">Bestseller</span>
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-4 p-6 border-t border-[#2d5a2d]">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 text-[#8FBC8F] hover:text-[#F5F5DC] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-[#C9A227] text-[#0D2818] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Product
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
