// ============================================================================
// Shop Page Component with Filters and Search
// ============================================================================
import { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Filter, 
  Search, 
  X, 
  ChevronDown, 
  Grid3X3, 
  LayoutList,
  SlidersHorizontal
} from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import type { ProductFilters } from '../types';

export default function ShopPage() {
  const { category: categoryParam } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState<ProductFilters>({
    category: categoryParam || searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: (searchParams.get('sort') as ProductFilters['sortBy']) || 'popularity',
  });
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchInput, setSearchInput] = useState(filters.search || '');

  // Update filters when URL params change
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: categoryParam || '',
      search: searchParams.get('search') || '',
    }));
    setSearchInput(searchParams.get('search') || '');
  }, [categoryParam, searchParams]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (filters.category) {
      const category = categories.find(c => c.slug === filters.category);
      if (category) {
        result = result.filter(p => p.category_id === category.id);
      }
    }

    // Filter by search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.category?.name.toLowerCase().includes(searchLower)
      );
    }

    // Filter by price
    if (filters.minPrice !== undefined) {
      result = result.filter(p => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter(p => p.price <= filters.maxPrice!);
    }

    // Sort
    switch (filters.sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime());
        break;
      case 'popularity':
      default:
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }

    return result;
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchInput) {
      newParams.set('search', searchInput);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      search: '',
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'popularity',
    });
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  };

  const activeFiltersCount = [
    filters.category,
    filters.search,
    filters.minPrice !== undefined,
    filters.maxPrice !== undefined,
  ].filter(Boolean).length;

  const currentCategory = categories.find(c => c.slug === filters.category);

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16">
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#F5F5DC]">
                  {currentCategory ? currentCategory.name : 'All Products'}
                </h1>
                <p className="text-[#8FBC8F] mt-2">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="flex-1 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full bg-[#1a3a25] border border-[#2d5a2d] rounded-full py-3 pl-12 pr-4 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227]"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        const newParams = new URLSearchParams(searchParams);
                        newParams.delete('search');
                        setSearchParams(newParams);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8FBC8F] hover:text-[#F5F5DC]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </motion.div>

          {/* Filters Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-[#1a3a25] rounded-xl border border-[#2d5a2d]"
          >
            <div className="flex items-center gap-4">
              {/* Filter Button */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isFilterOpen || activeFiltersCount > 0
                    ? 'bg-[#C9A227] text-[#0D2818]'
                    : 'bg-[#0D2818] text-[#F5F5DC] border border-[#2d5a2d] hover:border-[#C9A227]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="ml-1 w-5 h-5 bg-[#0D2818] text-[#C9A227] rounded-full text-xs flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-[#8FBC8F] hover:text-[#C9A227] text-sm flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as ProductFilters['sortBy'] }))}
                  className="appearance-none bg-[#0D2818] border border-[#2d5a2d] text-[#F5F5DC] px-4 py-2 pr-10 rounded-lg focus:outline-none focus:border-[#C9A227] cursor-pointer"
                >
                  <option value="popularity">Most Popular</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8FBC8F] pointer-events-none" />
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-[#2d5a2d] rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-[#C9A227] text-[#0D2818]' : 'text-[#8FBC8F] hover:text-[#F5F5DC]'}`}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-[#C9A227] text-[#0D2818]' : 'text-[#8FBC8F] hover:text-[#F5F5DC]'}`}
                >
                  <LayoutList className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Filter Panel */}
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 bg-[#1a3a25] rounded-xl border border-[#2d5a2d]"
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Categories */}
                <div>
                  <h3 className="text-[#F5F5DC] font-semibold mb-4">Categories</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={!filters.category}
                        onChange={() => setFilters(prev => ({ ...prev, category: '' }))}
                        className="w-4 h-4 accent-[#C9A227]"
                      />
                      <span className="text-[#8FBC8F]">All Categories</span>
                    </label>
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={filters.category === category.slug}
                          onChange={() => setFilters(prev => ({ ...prev, category: category.slug }))}
                          className="w-4 h-4 accent-[#C9A227]"
                        />
                        <span className="text-[#8FBC8F]">{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-[#F5F5DC] font-semibold mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[#8FBC8F] text-sm">Min Price: ₹{filters.minPrice || 0}</label>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        value={filters.minPrice || 0}
                        onChange={(e) => setFilters(prev => ({ ...prev, minPrice: parseInt(e.target.value) }))}
                        className="w-full accent-[#C9A227]"
                      />
                    </div>
                    <div>
                      <label className="text-[#8FBC8F] text-sm">Max Price: ₹{filters.maxPrice || 2000}</label>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        value={filters.maxPrice || 2000}
                        onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
                        className="w-full accent-[#C9A227]"
                      />
                    </div>
                  </div>
                </div>

                {/* Active Filters */}
                <div>
                  <h3 className="text-[#F5F5DC] font-semibold mb-4">Active Filters</h3>
                  <div className="flex flex-wrap gap-2">
                    {filters.category && (
                      <span className="inline-flex items-center gap-1 bg-[#C9A227]/20 text-[#C9A227] px-3 py-1 rounded-full text-sm">
                        Category: {currentCategory?.name}
                        <button onClick={() => setFilters(prev => ({ ...prev, category: '' }))}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {filters.search && (
                      <span className="inline-flex items-center gap-1 bg-[#C9A227]/20 text-[#C9A227] px-3 py-1 rounded-full text-sm">
                        Search: {filters.search}
                        <button onClick={() => {
                          setFilters(prev => ({ ...prev, search: '' }));
                          setSearchInput('');
                          const newParams = new URLSearchParams(searchParams);
                          newParams.delete('search');
                          setSearchParams(newParams);
                        }}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {(filters.minPrice !== undefined || filters.maxPrice !== undefined) && (
                      <span className="inline-flex items-center gap-1 bg-[#C9A227]/20 text-[#C9A227] px-3 py-1 rounded-full text-sm">
                        Price: ₹{filters.minPrice || 0} - ₹{filters.maxPrice || 2000}
                        <button onClick={() => setFilters(prev => ({ ...prev, minPrice: undefined, maxPrice: undefined }))}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {activeFiltersCount === 0 && (
                      <p className="text-[#8FBC8F] text-sm">No active filters</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Filter className="w-16 h-16 text-[#2d5a2d] mx-auto mb-4" />
              <h3 className="text-[#F5F5DC] text-xl font-semibold mb-2">No products found</h3>
              <p className="text-[#8FBC8F] mb-6">Try adjusting your filters or search query</p>
              <button
                onClick={clearFilters}
                className="bg-[#C9A227] text-[#0D2818] px-6 py-3 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
