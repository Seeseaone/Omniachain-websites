import { motion, AnimatePresence } from "motion/react";
import { X, Check, ArrowRight, Zap, Shield, Users, TrendingUp } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface ProductDetail {
  title: string;
  subtitle: string;
  description: string;
  keyFeatures: string[];
  technicalAdvantages: {
    icon: string;
    title: string;
    description: string;
  }[];
  useCases: string[];
  roadmap: {
    phase: string;
    items: string[];
    status: string;
  }[];
  ctaText?: string;
  ctaUrl?: string;
}

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  icon: LucideIcon;
  gradient: string;
}

const iconMap: Record<string, LucideIcon> = {
  zap: Zap,
  shield: Shield,
  users: Users,
  trending: TrendingUp,
};

export function ProductDetailModal({ isOpen, onClose, productId, icon: Icon, gradient }: ProductDetailModalProps) {
  const { t } = useTranslation();
  
  const productDetail: ProductDetail = t(`productDetails.${productId}`, { returnObjects: true }) as ProductDetail;

  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      
      // Prevent scrolling
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      
      return () => {
        // Restore scrolling
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        
        // Restore scroll position
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!productDetail) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999]"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-[9999] overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header with gradient */}
                <div className={`relative bg-gradient-to-r ${gradient} px-6 py-5 text-white`}>
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-lg">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold mb-0.5">{productDetail.title}</h2>
                      <p className="text-sm opacity-90">{productDetail.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 py-5 space-y-6 max-h-[calc(100vh-280px)] overflow-y-auto">
                  {/* Description */}
                  <div>
                    <p className="text-slate-600 leading-relaxed">{productDetail.description}</p>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <div className={`w-1 h-5 bg-gradient-to-b ${gradient} rounded-full`}></div>
                      {t('productDetails.sections.keyFeatures')}
                    </h3>
                    <div className="grid md:grid-cols-2 gap-2">
                      {productDetail.keyFeatures.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-lg"
                        >
                          <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-slate-700">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Advantages */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <div className={`w-1 h-5 bg-gradient-to-b ${gradient} rounded-full`}></div>
                      {t('productDetails.sections.technicalAdvantages')}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {productDetail.technicalAdvantages.map((advantage, idx) => {
                        const AdvantageIcon = iconMap[advantage.icon] || Zap;
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <div className={`inline-flex p-1.5 bg-gradient-to-br ${gradient} rounded-lg flex-shrink-0`}>
                                <AdvantageIcon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 text-sm mb-1">{advantage.title}</h4>
                                <p className="text-xs text-slate-600 leading-relaxed">{advantage.description}</p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Use Cases & Roadmap in 2 columns */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    {/* Use Cases */}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <div className={`w-1 h-5 bg-gradient-to-b ${gradient} rounded-full`}></div>
                        {t('productDetails.sections.useCases')}
                      </h3>
                      <div className="space-y-2">
                        {productDetail.useCases.map((useCase, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.04 }}
                            className="flex items-start gap-2.5 p-2.5 bg-slate-50 rounded-lg"
                          >
                            <div className={`w-6 h-6 bg-gradient-to-br ${gradient} rounded-md flex items-center justify-center flex-shrink-0 text-white text-xs font-bold`}>
                              {idx + 1}
                            </div>
                            <span className="text-sm text-slate-700 pt-0.5">{useCase}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Roadmap */}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <div className={`w-1 h-5 bg-gradient-to-b ${gradient} rounded-full`}></div>
                        {t('productDetails.sections.roadmap')}
                      </h3>
                      <div className="space-y-3">
                        {productDetail.roadmap.map((phase, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="relative pl-6 pb-3 border-l-2 border-slate-200 last:border-0 last:pb-0"
                          >
                            <div className={`absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-gradient-to-br ${gradient}`}></div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <h4 className="font-semibold text-slate-900 text-sm">{phase.phase}</h4>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                phase.status === 'completed' ? 'bg-green-100 text-green-700' :
                                phase.status === 'inProgress' ? 'bg-blue-100 text-blue-700' :
                                'bg-slate-100 text-slate-600'
                              }`}>
                                {t(`productDetails.status.${phase.status}`)}
                              </span>
                            </div>
                            <ul className="space-y-0.5">
                              {phase.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="text-xs text-slate-600 flex items-start gap-1.5">
                                  <span className="text-slate-400 mt-0.5">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      onClick={onClose}
                      className="flex-1 py-2.5 px-5 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      {t('productDetails.buttons.close')}
                    </button>
                    {productDetail.ctaUrl ? (
                      <a
                        href={productDetail.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 py-2.5 px-5 bg-gradient-to-r ${gradient} text-white text-sm rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium`}
                      >
                        {productDetail.ctaText || t('productDetails.buttons.learnMore')}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        className={`flex-1 py-2.5 px-5 bg-gradient-to-r ${gradient} text-white text-sm rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium`}
                      >
                        {t('productDetails.buttons.comingSoon')}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
