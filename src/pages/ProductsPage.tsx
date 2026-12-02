import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Sparkles,
  Search,
  Eye,
  MessageCircle,
  CheckCircle2,
  Phone,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  COMPANY_INFO,
  ProductItem
} from '../data/furnitureData';
import LightboxModal from '../components/LightboxModal';
import SectionBackdrop from '../components/SectionBackdrop';
import { SECTION_BACKGROUNDS } from '../data/sectionBackgrounds';
import {
  RevealLabel,
  RevealHeading,
  RevealSubheading,
  RevealParagraph,
  RevealBreadcrumb,
  RevealCard,
  RevealImage,
  RevealIcon,
  RevealItem,
} from '../components/MotionPrimitives';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'ALL';
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Sync state if URL search param changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && (PRODUCT_CATEGORIES as readonly string[]).includes(cat)) {
      setActiveCategory(cat);
    } else if (cat === 'ALL' || !cat) {
      setActiveCategory('ALL');
    }
  }, [searchParams]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (category === 'ALL') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === 'ALL' || product.category === activeCategory;
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.alt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#F5F3EF]">
      {/* Header Banner - Luxury Dining Room Furniture Photography */}
      <section className="relative overflow-hidden bg-[#202C35] text-[#F5F3EF] py-14 sm:py-20 border-b border-[#C5A46D]/25">
        <SectionBackdrop
          src={SECTION_BACKGROUNDS.productsBanner}
          tone="banner-navy"
          priority
          positionClassName="object-center"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealLabel
            as="div"
            immediate
            delay={0.04}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#202C35]/60 backdrop-blur-xs border border-[#C5A46D]/55 rounded-full text-xs font-semibold text-[#C5A46D] tracking-wider uppercase mb-4"
          >
            <RevealIcon immediate delay={0.08}>
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
            </RevealIcon>
            <span className="font-phone-number">Showroom Catalog & Custom Made in India</span>
          </RevealLabel>
          <RevealHeading
            as="h1"
            immediate
            delay={0.12}
            className="font-heading text-3xl sm:text-4xl md:text-[46px] font-bold tracking-[-0.015em] text-[#FFFFFF] leading-[1.16] drop-shadow-[0_2px_10px_rgba(16,24,31,0.75)]"
          >
            Our Products
          </RevealHeading>
          <RevealSubheading
            as="p"
            immediate
            delay={0.22}
            className="font-serif-luxury italic text-[#C5A46D] text-lg sm:text-[22px] mt-3 font-medium drop-shadow-[0_2px_8px_rgba(16,24,31,0.8)]"
          >
            "The Furniture Of Your Dreams..."
          </RevealSubheading>
          <RevealBreadcrumb
            immediate
            delay={0.32}
            className="flex items-center justify-center gap-2 text-xs text-[#FFFFFF] mt-4 font-normal drop-shadow-[0_1px_6px_rgba(16,24,31,0.8)]"
          >
            <Link to="/" className="link-luxury-underline hover:text-[#C5A46D] transition-colors">Home</Link>
            <span className="text-[#C5A46D]/75">/</span>
            <span className="text-[#FFFFFF] font-medium">Our Products</span>
          </RevealBreadcrumb>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls: Category Filter Tabs and Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-[#202C35]/12">
            {/* Category Filter Tabs */}
            <RevealItem
              delay={0.06}
              y={10}
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#202C35]/12 rounded-xl w-full md:w-auto shadow-xs"
            >
              <button
                onClick={() => handleCategoryChange('ALL')}
                className={`btn-luxury-motion px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg ${
                  activeCategory === 'ALL'
                    ? 'bg-[#202C35] text-[#FFFFFF] shadow-xs'
                    : 'text-[#252525]/75 hover:text-[#202C35] hover:bg-[#F5F3EF]'
                }`}
              >
                All Products <span className="font-phone-number ml-1">({PRODUCTS.length})</span>
              </button>
              {PRODUCT_CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`btn-luxury-motion px-3.5 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg ${
                      activeCategory === cat
                        ? 'bg-[#C5A46D] text-[#202C35] font-bold shadow-xs'
                        : 'text-[#252525]/75 hover:text-[#202C35] hover:bg-[#F5F3EF]'
                    }`}
                  >
                    {cat} <span className="font-phone-number ml-1 text-[11px]">({count})</span>
                  </button>
                );
              })}
            </RevealItem>

            {/* Quick Search */}
            <RevealItem delay={0.14} y={10} className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#5C656C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#202C35]/15 rounded-xl text-xs text-[#252525] placeholder-[#5C656C] focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D] shadow-xs transition-all"
              />
            </RevealItem>
          </div>

          {/* Active Filter Summary */}
          <RevealLabel
            as="div"
            delay={0.18}
            className="py-4 flex items-center justify-between text-[13px] text-[#5C656C] font-normal"
          >
            <div>
              Showing <span className="font-phone-number font-bold text-[#202C35]">{filteredProducts.length}</span> of <span className="font-phone-number font-bold text-[#202C35]">{PRODUCTS.length}</span> authentic showroom products
              {activeCategory !== 'ALL' && (
                <span> in <span className="font-semibold text-[#AD8C54]">{activeCategory}</span></span>
              )}
            </div>
            {activeCategory !== 'ALL' && (
              <button
                onClick={() => handleCategoryChange('ALL')}
                className="link-luxury-underline text-[#AD8C54] hover:text-[#202C35] font-medium transition-colors"
              >
                Clear category filter
              </button>
            )}
          </RevealLabel>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <RevealCard
              delay={0.08}
              className="bg-[#FFFFFF] rounded-2xl border border-[#202C35]/12 p-12 text-center my-8 shadow-xs"
            >
              <RevealIcon delay={0.12} className="mb-3">
                <SlidersHorizontal className="w-8 h-8 text-[#C5A46D]" />
              </RevealIcon>
              <RevealHeading as="h3" delay={0.16} className="font-heading text-lg font-bold text-[#202C35]">
                No products found
              </RevealHeading>
              <RevealParagraph delay={0.22} className="text-[13.5px] text-[#5C656C] mt-1 font-normal">
                Try searching for another keyword or clear the category filter.
              </RevealParagraph>
              <RevealItem delay={0.28} y={8}>
                <button
                  onClick={() => {
                    setActiveCategory('ALL');
                    setSearchQuery('');
                  }}
                  className="btn-luxury-motion mt-4 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] bg-[#202C35] rounded-lg hover:bg-[#C5A46D] hover:text-[#202C35]"
                >
                  Reset All Filters
                </button>
              </RevealItem>
            </RevealCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product, index) => {
                const whatsappText = encodeURIComponent(
                  `Hello Gayatri Furniture! I would like to inquire about "${product.title}" (${product.category}). Could you please share more details?`
                );
                const colDelay = (index % 3) * 0.09;
                return (
                  <RevealCard
                    key={product.id}
                    delay={colDelay}
                    className="group card-luxury-hover bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#202C35]/10 hover:border-[#C5A46D] hover:shadow-[0_16px_36px_rgba(32,44,53,0.12)] flex flex-col"
                  >
                    {/* Image Box */}
                    <RevealImage
                      delay={colDelay + 0.06}
                      className="relative aspect-[4/3] bg-[#F5F3EF] overflow-hidden cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        className="card-hover-img w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#202C35]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                          }}
                          className="btn-luxury-motion px-4 py-2 bg-[#FFFFFF] text-[#202C35] border border-[#C5A46D] rounded-lg text-xs font-semibold shadow-md flex items-center gap-1.5 hover:bg-[#C5A46D] hover:text-[#202C35]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Full Photo</span>
                        </button>
                      </div>
                      <RevealLabel
                        as="div"
                        delay={colDelay + 0.12}
                        className="absolute top-3 left-3 bg-[#202C35]/90 backdrop-blur-xs text-[#C5A46D] text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded border border-[#2E3E4A]"
                      >
                        {product.category}
                      </RevealLabel>
                    </RevealImage>

                    {/* Content Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <RevealHeading
                          as="h3"
                          delay={colDelay + 0.14}
                          className="font-heading text-base font-bold text-[#202C35] group-hover:text-[#AD8C54] transition-colors leading-snug"
                        >
                          {product.title}
                        </RevealHeading>
                        <RevealParagraph
                          delay={colDelay + 0.2}
                          className="text-[13px] text-[#5C656C] mt-1 font-normal line-clamp-1"
                        >
                          Original Handcrafted Design · Vadodara
                        </RevealParagraph>
                      </div>

                      <RevealItem
                        delay={colDelay + 0.24}
                        y={8}
                        className="mt-5 pt-3.5 border-t border-[#202C35]/10 flex items-center justify-between gap-2"
                      >
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="group/inspect link-luxury-underline inline-flex items-center gap-1 text-xs font-semibold text-[#252525]/75 hover:text-[#202C35] transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/inspect:scale-110" />
                          <span>Inspect</span>
                        </button>

                        <a
                          href={`https://wa.me/918320040689?text=${whatsappText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/wa btn-luxury-motion inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#202C35] bg-[#F5F3EF] hover:bg-[#202C35] hover:text-[#FFFFFF] border border-[#C5A46D]/45 hover:border-[#202C35] rounded-lg"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/wa:scale-110" />
                          <span>WhatsApp Inquire</span>
                        </a>
                      </RevealItem>
                    </div>
                  </RevealCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Comprehensive Catalog Offerings Notice - Pure White Backdrop with Warm Ivory Architectural Panel */}
      <section className="py-16 bg-[#FFFFFF] border-t border-[#202C35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealCard
            delay={0.06}
            className="bg-[#F5F3EF] rounded-2xl border border-[#C5A46D]/40 p-8 sm:p-10 shadow-[0_10px_28px_rgba(32,44,53,0.05)]"
          >
            <div>
              <RevealLabel
                delay={0.1}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] block mb-1"
              >
                Complete Range Of Products
              </RevealLabel>
              <RevealHeading
                as="h3"
                delay={0.16}
                className="font-heading text-xl sm:text-2xl lg:text-[28px] font-bold text-[#202C35] leading-[1.25] tracking-[-0.015em]"
              >
                Looking for Custom Dimensions, Fabrics, or Bulk Orders?
              </RevealHeading>
              <RevealParagraph
                delay={0.24}
                className="text-sm sm:text-[15px] text-[#252525]/80 mt-2 leading-[1.75] font-normal max-w-3xl"
              >
                Whether you need Recliners, Loungers, Couches, Double Beds, Mattresses, Wardrobes/Cupboards, Dressing Table, TV Units, Dining Table, Office Furniture, or Study Table, our master craftsmen create bespoke furniture tailored to your exact floor plan and budget.
              </RevealParagraph>

              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-[#252525]">
                {COMPANY_INFO.allProductOfferings.map((item, idx) => (
                  <RevealItem
                    as="span"
                    key={item}
                    delay={0.26 + (idx % 6) * 0.04}
                    y={8}
                    className="group/chip card-luxury-hover inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFFFF] border border-[#202C35]/12 hover:border-[#C5A46D] rounded-md shadow-2xs"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#C5A46D] icon-luxury-motion group-hover/chip:scale-115" />
                    <span className="tracking-wide">{item}</span>
                  </RevealItem>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <RevealItem delay={0.38} y={10}>
                  <Link
                    to="/contact"
                    className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FFFFFF] bg-[#202C35] hover:bg-[#C5A46D] hover:text-[#202C35] border border-[#202C35] hover:border-[#C5A46D] rounded-lg shadow-xs hover:shadow-[0_10px_24px_rgba(32,44,53,0.16)]"
                  >
                    <span>Request Custom Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 icon-luxury-motion group-hover/btn:translate-x-1" />
                  </Link>
                </RevealItem>
                <RevealItem delay={0.44} y={10}>
                  <a
                    href="tel:+918320040689"
                    className="group/btn btn-luxury-motion inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#202C35] bg-[#FFFFFF] border border-[#C5A46D]/50 hover:bg-[#ECE8E0] hover:border-[#C5A46D] rounded-lg"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A46D] icon-luxury-motion group-hover/btn:scale-110" />
                    <span className="font-phone-number font-bold">Call +91 83200 40689</span>
                  </a>
                </RevealItem>
              </div>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProduct && (
        <LightboxModal
          isOpen={true}
          onClose={() => setSelectedProduct(null)}
          image={selectedProduct.image}
          title={selectedProduct.title}
          category={selectedProduct.category}
          alt={selectedProduct.alt}
        />
      )}
    </div>
  );
}
