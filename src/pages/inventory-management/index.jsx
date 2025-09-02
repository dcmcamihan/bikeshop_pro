import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';

import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import InventoryTable from './components/InventoryTable';
import InventoryFilters from './components/InventoryFilters';
import BulkActionsToolbar from './components/BulkActionsToolbar';
import InventorySidebar from './components/InventorySidebar';
import ProductModal from './components/ProductModal';
import MobileInventoryCard from './components/MobileInventoryCard';

const InventoryManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    brand: '',
    stockStatus: '',
    priceRange: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Mock data
  const mockProducts = [
    {
      id: 1,
      name: "Trek Domane SL 7",
      sku: "TRK-DOM-SL7-2024",
      category: "road",
      brand: "trek",
      description: "High-performance carbon road bike with endurance geometry",
      price: 4999.99,
      cost: 3200.00,
      stock: 5,
      reorderLevel: 3,
      supplier: "Trek Distribution",
      supplierId: "trek-dist",
      barcode: "123456789012",
      weight: 18.5,
      dimensions: "56cm frame",
      color: "Matte Black",
      size: "56cm",
      material: "Carbon Fiber",
      warranty: "2 years",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-20T10:30:00Z",
      isActive: true,
      trackInventory: true
    },
    {
      id: 2,
      name: "Specialized Rockhopper Elite",
      sku: "SPZ-RH-ELT-2024",
      category: "mountain",
      brand: "specialized",
      description: "Versatile hardtail mountain bike for trail adventures",
      price: 1299.99,
      cost: 850.00,
      stock: 12,
      reorderLevel: 5,
      supplier: "Specialized Direct",
      supplierId: "spz-direct",
      barcode: "123456789013",
      weight: 28.2,
      dimensions: "Large frame",
      color: "Forest Green",
      size: "Large",
      material: "Aluminum",
      warranty: "1 year",
      image: "https://images.unsplash.com/photo-1544191696-15693072e0e8?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-19T14:15:00Z",
      isActive: true,
      trackInventory: true
    },
    {
      id: 3,
      name: "Giant Escape 3",
      sku: "GNT-ESC-3-2024",
      category: "hybrid",
      brand: "giant",
      description: "Comfortable hybrid bike perfect for commuting and fitness",
      price: 549.99,
      cost: 350.00,
      stock: 2,
      reorderLevel: 8,
      supplier: "Giant Bicycles",
      supplierId: "giant-bikes",
      barcode: "123456789014",
      weight: 26.8,
      dimensions: "Medium frame",
      color: "Metallic Blue",
      size: "Medium",
      material: "Aluminum",
      warranty: "1 year",
      image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-18T09:45:00Z",
      isActive: true,
      trackInventory: true
    },
    {
      id: 4,
      name: "Cannondale Quick CX 3",
      sku: "CND-QCX-3-2024",
      category: "hybrid",
      brand: "cannondale",
      description: "Fast and efficient fitness bike with disc brakes",
      price: 899.99,
      cost: 580.00,
      stock: 0,
      reorderLevel: 4,
      supplier: "Cannondale Sports",
      supplierId: "cnd-sports",
      barcode: "123456789015",
      weight: 24.5,
      dimensions: "Small frame",
      color: "Acid Red",
      size: "Small",
      material: "Aluminum",
      warranty: "1 year",
      image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-17T16:20:00Z",
      isActive: true,
      trackInventory: true
    },
    {
      id: 5,
      name: "Scott E-Aspect 930",
      sku: "SCT-EA-930-2024",
      category: "electric",
      brand: "scott",
      description: "Electric mountain bike with powerful motor and long-range battery",
      price: 3299.99,
      cost: 2100.00,
      stock: 8,
      reorderLevel: 3,
      supplier: "Scott Sports",
      supplierId: "scott-sports",
      barcode: "123456789016",
      weight: 48.2,
      dimensions: "Large frame",
      color: "Matte Grey",
      size: "Large",
      material: "Aluminum",
      warranty: "2 years",
      image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-16T11:10:00Z",
      isActive: true,
      trackInventory: true
    },
    {
      id: 6,
      name: "Bike Helmet - Premium",
      sku: "ACC-HLM-PRM-2024",
      category: "accessories",
      brand: "specialized",
      description: "Lightweight and ventilated bike helmet with MIPS technology",
      price: 129.99,
      cost: 75.00,
      stock: 25,
      reorderLevel: 10,
      supplier: "Safety Gear Co",
      supplierId: "safety-gear",
      barcode: "123456789017",
      weight: 0.8,
      dimensions: "Medium size",
      color: "Matte Black",
      size: "Medium",
      material: "Polycarbonate",
      warranty: "1 year",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
      lastUpdated: "2025-01-15T13:30:00Z",
      isActive: true,
      trackInventory: true
    }
  ];

  const mockSuppliers = [
    { id: "trek-dist", name: "Trek Distribution" },
    { id: "spz-direct", name: "Specialized Direct" },
    { id: "giant-bikes", name: "Giant Bicycles" },
    { id: "cnd-sports", name: "Cannondale Sports" },
    { id: "scott-sports", name: "Scott Sports" },
    { id: "safety-gear", name: "Safety Gear Co" }
  ];

  const mockRecentMovements = [
    {
      id: 1,
      productName: "Trek Domane SL 7",
      type: "sale",
      quantity: -1,
      timestamp: "2025-01-23T09:15:00Z"
    },
    {
      id: 2,
      productName: "Specialized Rockhopper Elite",
      type: "restock",
      quantity: 5,
      timestamp: "2025-01-23T08:30:00Z"
    },
    {
      id: 3,
      productName: "Giant Escape 3",
      type: "sale",
      quantity: -2,
      timestamp: "2025-01-22T16:45:00Z"
    },
    {
      id: 4,
      productName: "Bike Helmet - Premium",
      type: "adjustment",
      quantity: -1,
      timestamp: "2025-01-22T14:20:00Z"
    },
    {
      id: 5,
      productName: "Scott E-Aspect 930",
      type: "return",
      quantity: 1,
      timestamp: "2025-01-22T11:10:00Z"
    }
  ];

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = mockProducts?.filter(product => {
      // Search filter
      if (filters?.search) {
        const searchLower = filters?.search?.toLowerCase();
        if (!product?.name?.toLowerCase()?.includes(searchLower) &&
            !product?.sku?.toLowerCase()?.includes(searchLower) &&
            !product?.description?.toLowerCase()?.includes(searchLower)) {
          return false;
        }
      }

      // Category filter
      if (filters?.category && product?.category !== filters?.category) {
        return false;
      }

      // Brand filter
      if (filters?.brand && product?.brand !== filters?.brand) {
        return false;
      }

      // Stock status filter
      if (filters?.stockStatus) {
        if (filters?.stockStatus === 'out-of-stock' && product?.stock > 0) return false;
        if (filters?.stockStatus === 'low-stock' && (product?.stock === 0 || product?.stock > product?.reorderLevel)) return false;
        if (filters?.stockStatus === 'in-stock' && product?.stock <= product?.reorderLevel) return false;
      }

      // Price range filter
      if (filters?.priceRange) {
        const [min, max] = filters?.priceRange?.split('-')?.map(p => p === '+' ? Infinity : parseFloat(p));
        if (product?.price < min || (max !== Infinity && product?.price > max)) {
          return false;
        }
      }

      return true;
    });

    // Sort products
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (typeof aValue === 'string') {
          aValue = aValue?.toLowerCase();
          bValue = bValue?.toLowerCase();
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [filters, sortConfig]);

  // Calculate summary data
  const summaryData = useMemo(() => {
    const totalProducts = mockProducts?.length;
    const totalValue = mockProducts?.reduce((sum, product) => sum + (product?.price * product?.stock), 0);
    const lowStockCount = mockProducts?.filter(p => p?.stock > 0 && p?.stock <= p?.reorderLevel)?.length;
    const outOfStockCount = mockProducts?.filter(p => p?.stock === 0)?.length;

    return {
      totalProducts,
      totalValue,
      lowStockCount,
      outOfStockCount
    };
  }, []);

  // Get low stock items
  const lowStockItems = useMemo(() => {
    return mockProducts?.filter(product => product?.stock > 0 && product?.stock <= product?.reorderLevel)?.slice(0, 5);
  }, []);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleSelectItem = (id, checked) => {
    if (checked) {
      setSelectedItems([...selectedItems, id]);
    } else {
      setSelectedItems(selectedItems?.filter(item => item !== id));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedItems(filteredAndSortedProducts?.map(product => product?.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setSelectedItems([]); // Clear selection when filters change
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: '',
      brand: '',
      stockStatus: '',
      priceRange: ''
    });
  };

  // Barcode scan removed

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowProductModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductModal(true);
  };

  const handleDuplicateProduct = (product) => {
    const duplicatedProduct = {
      ...product,
      id: Date.now(),
      name: `${product?.name} (Copy)`,
      sku: `${product?.sku}-COPY`,
      stock: 0
    };
    setEditingProduct(duplicatedProduct);
    setShowProductModal(true);
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Are you sure you want to delete "${product?.name}"?`)) {
      console.log('Deleting product:', product?.id);
      // In a real app, this would make an API call
    }
  };

  const handleSaveProduct = async (productData) => {
    console.log('Saving product:', productData);
    // In a real app, this would make an API call
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
  };

  const handleBulkEdit = () => {
    console.log('Bulk editing items:', selectedItems);
    alert(`Bulk edit would open for ${selectedItems?.length} selected items`);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedItems?.length} selected items?`)) {
      console.log('Bulk deleting items:', selectedItems);
      setSelectedItems([]);
    }
  };

  const handleBulkExport = () => {
    console.log('Exporting items:', selectedItems);
    alert(`Exporting ${selectedItems?.length} selected items to CSV`);
  };

  const handleBulkPriceUpdate = () => {
    console.log('Bulk price update for items:', selectedItems);
    alert(`Price update dialog would open for ${selectedItems?.length} selected items`);
  };

  const handleBulkCategoryUpdate = () => {
    console.log('Bulk category update for items:', selectedItems);
    alert(`Category update dialog would open for ${selectedItems?.length} selected items`);
  };

  const handleReorderClick = (item) => {
    console.log('Reordering item:', item);
    alert(`Reorder dialog would open for ${item?.name}`);
  };

  const handleViewMovements = () => {
    console.log('Viewing all stock movements');
    alert('Stock movements report would open');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={handleSidebarToggle} />
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={handleSidebarToggle} />
      <main className={`pt-15 transition-smooth ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        <div className="p-6">
          <div className="max-w-full mx-auto">
            {/* Page Header */}
            <div className="mb-6">
              <Breadcrumb />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-heading font-bold text-2xl text-foreground">
                    Inventory Management
                  </h1>
                  <p className="font-body text-muted-foreground mt-1">
                    Manage your product catalog and monitor stock levels
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Link to="/product-details">
                    <Button
                      variant="outline"
                      iconName="Eye"
                      iconPosition="left"
                      iconSize={18}
                    >
                      View Details
                    </Button>
                  </Link>
                  <Button
                    onClick={handleAddProduct}
                    iconName="Plus"
                    iconPosition="left"
                    iconSize={18}
                  >
                    Add Product
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Main Content */}
              <div className="xl:col-span-3 space-y-6">
                {/* Filters */}
                <InventoryFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />

                {/* Bulk Actions */}
                <BulkActionsToolbar
                  selectedCount={selectedItems?.length}
                  onBulkEdit={handleBulkEdit}
                  onBulkDelete={handleBulkDelete}
                  onBulkExport={handleBulkExport}
                  onBulkPriceUpdate={handleBulkPriceUpdate}
                  onBulkCategoryUpdate={handleBulkCategoryUpdate}
                  onClearSelection={() => setSelectedItems([])}
                />

                {/* Products Table/Cards */}
                {isMobile ? (
                  <div className="space-y-4">
                    {filteredAndSortedProducts?.map(product => (
                      <MobileInventoryCard
                        key={product?.id}
                        product={product}
                        isSelected={selectedItems?.includes(product?.id)}
                        onSelect={handleSelectItem}
                        onEdit={handleEditProduct}
                        onDuplicate={handleDuplicateProduct}
                        onDelete={handleDeleteProduct}
                      />
                    ))}
                  </div>
                ) : (
                  <InventoryTable
                    products={filteredAndSortedProducts}
                    selectedItems={selectedItems}
                    onSelectItem={handleSelectItem}
                    onSelectAll={handleSelectAll}
                    onEdit={handleEditProduct}
                    onDuplicate={handleDuplicateProduct}
                    onDelete={handleDeleteProduct}
                    sortConfig={sortConfig}
                    onSort={handleSort}
                  />
                )}

                {/* Results Summary */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>
                    Showing {filteredAndSortedProducts?.length} of {mockProducts?.length} products
                  </span>
                  <span>
                    {selectedItems?.length > 0 && `${selectedItems?.length} selected`}
                  </span>
                </div>
              </div>

              {/* Sidebar */}
              <div className="xl:col-span-1">
                <InventorySidebar
                  summaryData={summaryData}
                  lowStockItems={lowStockItems}
                  recentMovements={mockRecentMovements}
                  onReorderClick={handleReorderClick}
                  onViewMovements={handleViewMovements}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Product Modal */}
      <ProductModal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        product={editingProduct}
        onSave={handleSaveProduct}
        suppliers={mockSuppliers}
      />
    </div>
  );
};

export default InventoryManagement;