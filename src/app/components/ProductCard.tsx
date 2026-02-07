import { motion } from "motion/react";
import { LucideIcon, ArrowRight, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductDetailModal } from "./ProductDetailModal";

interface ProductCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  image: string;
  index: number;
  url?: string;
  productId: string;
  showDetailPage?: boolean;
}

export function ProductCard({
  icon: Icon,
  title,
  description,
  features,
  gradient,
  image,
  index,
  url,
  productId,
  showDetailPage = true,
}: ProductCardProps) {
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  const handleClick = () => {
    if (url) {
      window.open(url, '_blank');
    } else if (showDetailPage) {
      setShowDetail(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-xl transition-all duration-300"
    >
      {/* Image Background */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-40`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
        
        {/* Icon */}
        <div className="absolute top-4 left-4">
          <div className={`p-3 bg-gradient-to-br ${gradient} rounded-xl shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>

        {/* Features */}
        <div className="space-y-2 mb-6">
          {features.slice(0, isHovered ? features.length : 3).map((feature, idx) => (
            <motion.div
              key={idx}
              initial={isHovered && idx >= 3 ? { opacity: 0, height: 0 } : {}}
              animate={isHovered && idx >= 3 ? { opacity: 1, height: "auto" } : {}}
              className="flex items-start gap-2"
            >
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-700">{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <button 
          onClick={handleClick}
          className={`w-full py-3 px-4 bg-gradient-to-r ${gradient} text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group/btn`}
        >
          {url ? t('products.buttons.experience') : t('products.buttons.learnMore')}
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Hover Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-3 transition-opacity duration-300 pointer-events-none`}></div>

      {/* Product Detail Modal */}
      {showDetailPage && (
        <ProductDetailModal 
          isOpen={showDetail} 
          onClose={() => setShowDetail(false)} 
          productId={productId}
          icon={Icon}
          gradient={gradient}
        />
      )}
    </motion.div>
  );
}
