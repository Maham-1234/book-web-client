import { Link } from 'react-router-dom';
import type { Product } from '../../../types';
import { Card, CardContent, CardFooter, CardHeader } from '../../ui/card';
import { Badge } from '../../ui/badge';

interface ProductCardProps {
  product: Product;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://via.placeholder.com/400x400.png?text=No+Image';

  return (
    <Card className='flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1'>
      <CardHeader className='p-0'>
        <Link to={`/product/${product.slug}`} className='block'>
          <div className='aspect-[4/3] overflow-hidden'>
            <img
              src={imageUrl}
              alt={product.name}
              className='object-cover w-full h-full'
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className='p-4 flex-grow'>
        {product.category && (
          <Badge variant='outline' className='text-xs mb-2'>
            {product.category.name}
          </Badge>
        )}
        <h3 className='font-semibold text-lg leading-tight'>
          <Link to={`/product/${product.slug}`} className='hover:text-primary'>
            {product.name}
          </Link>
        </h3>
        <p className='text-sm text-muted-foreground mt-1'>
          {product.productType === 'Books' ? product.author : product.brand}
        </p>
      </CardContent>
      <CardFooter className='p-4 pt-0 flex justify-between items-center'>
        <p className='text-xl font-bold text-primary'>
          {formatCurrency(product.price)}
        </p>
        {product.stock === 0 && (
          <Badge variant='destructive'>Out of Stock</Badge>
        )}
      </CardFooter>
    </Card>
  );
}
