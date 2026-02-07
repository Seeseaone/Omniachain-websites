import { ProductCard } from "./ProductCard";
import {
  MessageCircle,
  Wallet,
  Gamepad2,
  TrendingUp,
  GitBranch,
  Shield,
  Rocket,
  Image,
  Network,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { siteConfig } from "../../config/site";

export function Products() {
  const { t } = useTranslation();

  const products = [
    {
      productId: "imWallet",
      icon: MessageCircle,
      title: t('products.imWallet.title'),
      description: t('products.imWallet.description'),
      features: t('products.imWallet.features', { returnObjects: true }) as string[],
      gradient: "from-cyan-600 to-teal-500",
      image: "https://images.unsplash.com/photo-1740477959012-62fd552ba999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIzJTIwY3J5cHRvJTIwbWVzc2FnaW5nJTIwYmxvY2tjaGFpbnxlbnwxfHx8fDE3NzAxNzM0NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      url: siteConfig.products.imWallet.url,
    },
    {
      productId: "gaming",
      icon: Gamepad2,
      title: t('products.gaming.title'),
      description: t('products.gaming.description'),
      features: t('products.gaming.features', { returnObjects: true }) as string[],
      gradient: "from-emerald-600 to-teal-500",
      image: "https://images.unsplash.com/photo-1660905419327-9ef1573426ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwZ2FtaW5nJTIwbWV0YXZlcnNlJTIwbmZ0fGVufDF8fHx8MTc3MDE3MzQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      url: siteConfig.products.gamePlatform.url,
    },
    {
      productId: "prediction",
      icon: TrendingUp,
      title: t('products.prediction.title'),
      description: t('products.prediction.description'),
      features: t('products.prediction.features', { returnObjects: true }) as string[],
      gradient: "from-teal-600 to-cyan-500",
      image: "https://images.unsplash.com/photo-1639825752750-5061ded5503b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGNoYXJ0JTIwZ3JhcGglMjB0cmFkaW5nfGVufDF8fHx8MTc3MDE3MzE3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "bridge",
      icon: GitBranch,
      title: t('products.bridge.title'),
      description: t('products.bridge.description'),
      features: t('products.bridge.features', { returnObjects: true }) as string[],
      gradient: "from-cyan-600 to-blue-500",
      image: "https://images.unsplash.com/photo-1601440225253-1290a96cd7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwYnJpZGdlJTIwbmV0d29yayUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzcwMTczNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "btcWallet",
      icon: Shield,
      title: t('products.btcWallet.title'),
      description: t('products.btcWallet.description'),
      features: t('products.btcWallet.features', { returnObjects: true }) as string[],
      gradient: "from-emerald-600 to-green-500",
      image: "https://images.unsplash.com/photo-1597781914467-a5b93258e748?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwc2VjdXJpdHklMjB2YXVsdCUyMG11bHRpc2lnfGVufDF8fHx8MTc3MDE3MzQ3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "launchpad",
      icon: Rocket,
      title: t('products.launchpad.title'),
      description: t('products.launchpad.description'),
      features: t('products.launchpad.features', { returnObjects: true }) as string[],
      gradient: "from-teal-600 to-emerald-500",
      image: "https://images.unsplash.com/photo-1636819488524-1f019c4e1c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHJvY2tldCUyMGxhdW5jaCUyMGljb258ZW58MXx8fHwxNzcwMTczMTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "nft",
      icon: Image,
      title: t('products.nft.title'),
      description: t('products.nft.description'),
      features: t('products.nft.features', { returnObjects: true }) as string[],
      gradient: "from-cyan-600 to-teal-500",
      image: "https://images.unsplash.com/photo-1663603846241-f29ca8b98622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGRpZ2l0YWwlMjBhcnQlMjBORlR8ZW58MXx8fHwxNzcwMTczMTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "rwa",
      icon: TrendingUp,
      title: t('products.rwa.title'),
      description: t('products.rwa.description'),
      features: t('products.rwa.features', { returnObjects: true }) as string[],
      gradient: "from-emerald-600 to-green-500",
      image: "https://images.unsplash.com/photo-1631799200294-0f1212ae90f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGJ1aWxkaW5nJTIwcHJvcGVydHklMjBpY29ufGVufDF8fHx8MTc3MDE3MzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      productId: "evm",
      icon: Network,
      title: t('products.evm.title'),
      description: t('products.evm.description'),
      features: t('products.evm.features', { returnObjects: true }) as string[],
      gradient: "from-emerald-600 to-cyan-500",
      image: "https://images.unsplash.com/photo-1667377052103-3d282994acf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGJsb2NrY2hhaW4lMjBuZXR3b3JrJTIwY3ViZXxlbnwxfHx8fDE3NzAxNzMxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-white via-slate-50 to-cyan-50">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(6 182 212 / 0.15) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-teal-200 rounded-full blur-3xl opacity-15"></div>
        
        {/* Decorative Lines */}
        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent opacity-30"></div>
        <div className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent opacity-30"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-32 right-12 w-40 h-40 border border-cyan-200 rounded-full opacity-20"></div>
        <div className="absolute bottom-32 left-16 w-32 h-32 border-2 border-emerald-200 rotate-45 opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('products.title')}
            <span className="bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-transparent">
              {t('products.titleHighlight')}
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.productId} {...product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
