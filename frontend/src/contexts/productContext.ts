import {
  createContext,
  useState,
  useCallback,
  useContext,
  type ReactNode,
} from 'react';

import type {
  Product,
  ProductContextType,
  ProductFilters,
  PaginatedResponse,
  ApiErrorResponse,
} from '../types';

import { 
  fetchProducts as apiFetchProducts, 
  fetchProductById as apiFetchProductById
} from '../api/modules/product';

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

type ProductProviderProps = {
  children: ReactNode;
};

export function ProductProvider({ children }: ProductProviderProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [paginatedData, setPaginatedData] = useState<PaginatedResponse<Product> | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  /**
   * Fetches a paginated list of products based on filter criteria.
   * @param filters - Options for searching, sorting, pagination, etc.
   */
  const fetchAllProducts = useCallback(async (filters?: ProductFilters) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiFetchProducts(filters);
      setProducts(response.data);
      setPaginatedData(response); 
    } catch (err) {
      const apiError = err as ApiErrorResponse;
      setError(apiError.message || 'Failed to load products.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Fetches a single product by its URL slug.
   * @param id - The product's unique slug.
   */
  const fetchProductById = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const { product } = await apiFetchProductById(id);
      setProduct(product);
    } catch (err) {
      const apiError = err as ApiErrorResponse;
      setError(apiError.message || 'Could not find the requested product.');
      setProduct(null); 
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clears the single product state. Useful when navigating away from a detail page.
   */
  const clearProduct = useCallback(() => {
    setProduct(null);
  }, []);

  const value: ProductContextType = {
    products,
    paginatedData,
    product,
    isLoading,
    error,
    fetchAllProducts,
    fetchProductById,
    clearProduct,
    clearError,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProduct(): ProductContextType {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
}