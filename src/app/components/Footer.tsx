import { Github, Twitter, Send, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { siteConfig } from "../../config/site";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useTranslation();
  
  const footerLinks = {
    [t('footer.product')]: [
      t('footer.productLinks.imWallet'),
      t('footer.productLinks.gaming'),
      t('footer.productLinks.prediction'),
      t('footer.productLinks.bridge'),
      t('footer.productLinks.launchpad')
    ],
    [t('footer.resources')]: [
      t('footer.resourceLinks.docs'),
      t('footer.resourceLinks.api'),
      t('footer.resourceLinks.whitepaper'),
      t('footer.resourceLinks.roadmap'),
      t('footer.resourceLinks.help')
    ],
    [t('footer.company')]: [
      t('footer.companyLinks.about'),
      t('footer.companyLinks.team'),
      t('footer.companyLinks.careers'),
      t('footer.companyLinks.partners'),
      t('footer.companyLinks.news')
    ],
    [t('footer.legal')]: [
      t('footer.legalLinks.terms'),
      t('footer.legalLinks.privacy'),
      t('footer.legalLinks.disclaimer'),
      t('footer.legalLinks.compliance'),
      t('footer.legalLinks.cookies')
    ],
  };

  const socialLinks = [
    { icon: Twitter, label: "Twitter", href: siteConfig.links.twitter },
    { icon: Github, label: "GitHub", href: siteConfig.links.github },
    { icon: Send, label: "Telegram", href: siteConfig.links.telegram },
    { icon: Mail, label: "Email", href: siteConfig.links.email },
  ];

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-white to-cyan-50 border-t border-slate-200 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `linear-gradient(to right, rgb(6 182 212 / 0.05) 1px, transparent 1px),
                           linear-gradient(to bottom, rgb(6 182 212 / 0.05) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Logo className="h-8 w-auto mb-4" />
            <p className="text-slate-600 text-sm mb-6">
              {t('footer.description')}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-200 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-slate-600 group-hover:text-slate-900 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-slate-900 font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-600 hover:text-slate-900 text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-slate-200 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center md:text-left md:max-w-none md:flex md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-slate-900 font-semibold mb-1">{t('footer.newsletter.title')}</h4>
              <p className="text-slate-600 text-sm">{t('footer.newsletter.description')}</p>
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                className="flex-1 px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white rounded-lg hover:from-cyan-700 hover:to-emerald-700 transition-all duration-200 whitespace-nowrap shadow-md">
                {t('footer.newsletter.button')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm text-center md:text-left">
            {t('footer.copyright')}
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              {t('footer.terms')}
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              {t('footer.cookies')}
            </a>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-10 right-1/3 w-64 h-64 border border-cyan-200 rounded-full opacity-10"></div>
      </div>
    </footer>
  );
}
