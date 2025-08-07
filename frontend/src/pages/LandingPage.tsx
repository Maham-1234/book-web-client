import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useProduct } from '../contexts/productContext';
import { useAuth } from '../contexts/authContext';

import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

import { SectionHeader } from '../components/pageComponents/SectionHeader';
import { StatsCard } from '../components/pageComponents/StatCard';
import { ProductList } from '../components/pageComponents/product/ProductList';

import { BookOpen, PenTool, Star, ArrowRight, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const {
    products,
    isLoading: productsLoading,
    fetchAllProducts,
  } = useProduct();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      fetchAllProducts({
        limit: 4,
        page: 1,
        sortBy: 'createdAt',
        sortOrder: 'DESC',
      });
    }
  }, [isAuthenticated, navigate, fetchAllProducts]);

  if (authLoading || (productsLoading && products.length === 0)) {
    return (
      <div className='flex justify-center items-center h-screen'>
        Loading...
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <>
      {/* Hero Section */}
      <section className='relative overflow-hidden py-20 text-center'>
        <div className='container mx-auto px-4 relative'>
          <div className='max-w-4xl mx-auto'>
            <Badge
              variant='secondary'
              className='px-4 py-2 text-sm font-medium mb-6'
            >
              <Sparkles className='w-4 h-4 mr-2' />
              For the Love of Reading & Writing
            </Badge>
            <h1 className='text-4xl md:text-6xl font-bold mb-6'>
              Find Your Next Story, <br />
              <span className='text-primary'>Craft Your Own</span>
            </h1>
            <p className='text-xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
              From timeless classics to the finest stationery, discover curated
              collections that inspire creativity and ignite imagination.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button
                size='lg'
                className='px-8 py-6 text-lg rounded-xl'
                asChild
              >
                <Link to='/shop'>
                  Explore Products <ArrowRight className='ml-2 w-5 h-5' />
                </Link>
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='px-8 py-6 text-lg rounded-xl'
                asChild
              >
                <Link to='/register'>Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='py-16 bg-muted/30'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <StatsCard
              Icon={BookOpen}
              value='10,000+'
              label='Titles & Novels'
            />
            <StatsCard
              Icon={PenTool}
              value='5,000+'
              label='Fine Stationeries'
            />
            <StatsCard Icon={Star} value='4.9/5' label='Customer Rating' />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className='py-20'>
        <div className='container mx-auto px-4'>
          <SectionHeader
            title='New Arrivals'
            subtitle='Check out the latest additions to our collection, freshly curated for you.'
          />
          <div className='mb-12'>
            <ProductList products={products} />
          </div>
          <div className='text-center'>
            <Button size='lg' variant='outline' asChild>
              <Link to='/shop'>
                View All Products <ArrowRight className='ml-2 w-4 h-4' />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4 relative'>
          <Card className='max-w-4xl mx-auto bg-background/50 border-0 shadow-sm'>
            <CardContent className='p-12 text-center'>
              <h2 className='text-3xl md:text-4xl font-bold mb-4'>
                Join Our Community of Creatives
              </h2>
              <p className='text-xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
                Create an account to save your favorite items, track your
                orders, and be the first to know about new arrivals and
                exclusive offers.
              </p>
              <Button
                size='lg'
                className='px-8 py-6 text-lg rounded-xl'
                asChild
              >
                <Link to='/register'>
                  Sign Up For Free <ArrowRight className='ml-2 w-5 h-5' />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
