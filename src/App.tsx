import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Globe, Moon, Sun, Phone, Mail, MessageCircle, 
  Check, ChevronRight, ArrowRight, Instagram, Facebook, Twitter,
  Clock, Leaf, ShieldCheck, Zap, User, MapPin, Target
} from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { cn, MEALS, TESTIMONIALS } from './lib/utils';
import './i18n';

// --- Components ---

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost', size?: 'sm' | 'md' | 'lg' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md',
      secondary: 'bg-white text-emerald-900 hover:bg-gray-100 border border-emerald-100',
      outline: 'bg-transparent border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
      ghost: 'bg-transparent hover:bg-gray-100 dark:hover:bg-white/10'
    };
    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg font-bold'
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all active:scale-95 disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

const Section = ({ id, children, className, title, subtitle, arTitle }: { id?: string, children: React.ReactNode, className?: string, title?: string, subtitle?: string, arTitle?: string }) => {
  const { i18n } = useTranslation();
  return (
    <section id={id} className={cn('py-20 px-6', className)}>
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && (
              <div className="flex flex-col items-center gap-2">
                <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
                {i18n.language === 'en' && arTitle && (
                  <span className="text-lg font-bold text-emerald-600/50">{arTitle}</span>
                )}
              </div>
            )}
            {subtitle && <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

const MealImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const [error, setError] = useState(false);
  return (
    <div className={cn("relative w-full h-full bg-emerald-50 dark:bg-emerald-900/10 flex items-center justify-center overflow-hidden", className)}>
      {!error ? (
        <img
          src={src}
          alt={alt}
          width={400}
          height={300}
          loading="lazy"
          onError={() => setError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <Leaf className="w-8 h-8 text-emerald-500/50 mb-2" />
          <span className="text-[10px] font-bold uppercase opacity-30">{alt}</span>
        </div>
      )}
    </div>
  );
};

const Card = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm overflow-hidden', className)} {...props}>
    {children}
  </div>
);

// --- Sections ---

const Header = ({ toggleLang, toggleTheme, theme }: { toggleLang: () => void, toggleTheme: () => void, theme: string }) => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: i18n.language === 'en' ? `${t('nav.howItWorks')} (إزاي بنشتغل)` : t('nav.howItWorks'), href: '#how-it-works' },
    { name: i18n.language === 'en' ? `${t('nav.benefits')} (المميزات)` : t('nav.benefits'), href: '#benefits' },
    { name: i18n.language === 'en' ? `${t('nav.pricing')} (الباقات)` : t('nav.pricing'), href: '#pricing' },
    { name: i18n.language === 'en' ? `${t('nav.menu')} (المنيو)` : t('nav.menu'), href: '#menu' },
    { name: i18n.language === 'en' ? `${t('nav.faq')} (الأسئلة)` : t('nav.faq'), href: '#faq' },
  ];

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md shadow-sm'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="text-2xl font-black text-emerald-600 flex items-center gap-2">
          <Leaf className="w-8 h-8" />
          <span className="hidden sm:inline">{t('brand')}</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <a key={item.href} href={item.href} className="text-sm font-medium hover:text-emerald-600 transition-colors">
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={toggleLang} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex flex-col items-center leading-none">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span className="text-xs font-bold uppercase">{i18n.language === 'ar' ? 'EN' : 'عربي'}</span>
            </div>
            <span className="text-[8px] font-bold opacity-50 mt-1">{i18n.language === 'ar' ? 'English' : 'العربية'}</span>
          </button>
          <Button size="sm" className="hidden sm:flex" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            {t('hero.ctaPrimary')} {i18n.language === 'en' && '(اشترك الآن)'}
          </Button>
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-zinc-900 border-b border-black/5 dark:border-white/5 p-6 md:hidden flex flex-col gap-4"
          >
            {navItems.map(item => (
              <a key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium py-2">
                {item.name}
              </a>
            ))}
            <Button className="w-full mt-4" onClick={() => { setIsMobileMenuOpen(false); document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }); }}>
              {t('hero.ctaPrimary')}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  const { t, i18n } = useTranslation();
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-bold mb-6 w-fit">
            <Clock className="w-4 h-4" />
            {t('hero.deliveryTime')}
          </div>
          <h1 className="text-4xl md:text-6xl xl:text-7xl font-black leading-tight mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
            {t('hero.subtitle')}
          </p>
          <ul className="space-y-3 mb-10">
            {[t('hero.bullet1'), t('hero.bullet2'), t('hero.bullet3')].map((bullet, i) => (
              <li key={i} className="flex items-center gap-3 font-medium text-sm md:text-base">
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 md:w-4 md:h-4" />
                </div>
                {bullet}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Button size="lg" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="flex flex-col items-start leading-none">
                <span className="flex items-center gap-2">
                  {t('hero.ctaPrimary')} {i18n.language === 'en' && '(اشترك الآن)'}
                  <Zap className="w-3 h-3 text-yellow-400 animate-pulse" />
                </span>
                <span className="text-[10px] opacity-70 mt-1">Starts from 899 EGP • Daily Delivery</span>
              </div>
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="flex flex-col items-start leading-none text-emerald-600">
                <span className="flex items-center gap-2">
                  {t('hero.ctaConsult')} {i18n.language === 'en' && '(استشارة مجانية)'}
                  <User className="w-3 h-3" />
                </span>
                <span className="text-[10px] opacity-70 mt-1">Free 15-min session • Expert Advice</span>
              </div>
            </Button>
          </div>
          <div className="flex items-center gap-6 opacity-60">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Cancel Anytime
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 text-emerald-500" />
              Fresh Daily
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
              <Zap className="w-4 h-4 text-emerald-500" />
              Macro Balanced
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-square max-h-[70vh] mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop" 
              alt="Healthy Meal" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <Card className="p-4 bg-white/90 dark:bg-black/80 backdrop-blur-md border-none">
                <div className="flex items-center gap-4 flex-row-reverse">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div className="flex-grow text-right">
                    <p className="text-sm font-bold">{t('hero.nextDelivery')}</p>
                    <p className="text-xs opacity-70">{t('hero.tomorrow')}</p>
                  </div>
                  <div className="mr-auto">
                    <span className="px-2 py-1 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase">{t('hero.onTrack')}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
          
          <div className="absolute -top-6 -right-6 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-black/5 dark:border-white/5 animate-bounce">
            <p className="text-2xl font-bold text-emerald-600">20+</p>
            <p className="text-[10px] font-bold uppercase opacity-50">{t('hero.weeklyMeals')}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = [
    { icon: <Target />, ...t('howItWorks.step1', { returnObjects: true }) as any },
    { icon: <Menu />, ...t('howItWorks.step2', { returnObjects: true }) as any },
    { icon: <Clock />, ...t('howItWorks.step3', { returnObjects: true }) as any },
  ];

  return (
    <Section id="how-it-works" title={t('howItWorks.title')} className="bg-gray-50 dark:bg-zinc-950">
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="text-center p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-black/5 dark:border-white/5"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-6">
              {React.cloneElement(step.icon as React.ReactElement, { className: 'w-8 h-8' })}
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

const Benefits = () => {
  const { t } = useTranslation();
  const benefits = [
    { icon: <Clock />, text: t('benefits.saveTime') },
    { icon: <ShieldCheck />, text: t('benefits.noPreservatives') },
    { icon: <Zap />, text: t('benefits.flexible') },
    { icon: <Leaf />, text: t('benefits.ecoFriendly') },
    { icon: <User />, text: t('benefits.nutritionist') },
    { icon: <Menu />, text: t('benefits.variety') },
  ];

  return (
    <Section id="benefits" title={t('benefits.title')}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              {React.cloneElement(b.icon as React.ReactElement, { className: 'w-6 h-6' })}
            </div>
            <p className="font-medium leading-relaxed">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Pricing = () => {
  const { t, i18n } = useTranslation();
  const plans = [
    { id: 'starter', ...t('pricing.starter', { returnObjects: true }) as any },
    { id: 'pro', ...t('pricing.pro', { returnObjects: true }) as any, popular: true },
    { id: 'western', ...t('pricing.western', { returnObjects: true }) as any },
    { id: 'elite', ...t('pricing.elite', { returnObjects: true }) as any },
    { id: 'keto', ...t('pricing.keto', { returnObjects: true }) as any },
    { id: 'vegan', ...t('pricing.vegan', { returnObjects: true }) as any },
  ];

  return (
    <Section id="pricing" title={t('pricing.title')} className="bg-gray-50 dark:bg-zinc-950">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card key={plan.id} className={cn(
            'relative p-8 flex flex-col',
            plan.popular && 'border-emerald-500 border-2 shadow-xl scale-105 z-10'
          )}>
            {plan.popular && (
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {plan.popularText || 'Most Popular'}
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{plan.desc}</p>
            </div>
            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className="text-sm font-bold opacity-50">EGP{t('pricing.perWeek')}</span>
              </div>
              {plan.oldPrice && (
                <span className="text-sm line-through opacity-40">{plan.oldPrice} EGP</span>
              )}
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((f: string, i: number) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <Check className="w-4 h-4 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>
            <Button 
              variant={plan.popular ? 'primary' : 'outline'} 
              className={cn(
                "w-full py-6",
                plan.id === 'western' && "border-amber-500 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
              )}
              onClick={() => {
                const form = document.getElementById('consultation-form');
                form?.scrollIntoView({ behavior: 'smooth' });
                // @ts-ignore
                document.getElementById('plan-select').value = plan.id;
              }}
            >
              <div className="flex flex-col items-center leading-none">
                <span className="font-black text-base flex items-center gap-2">
                  {t('hero.ctaPrimary')} {i18n.language === 'en' && '(اشترك الآن)'}
                  {plan.id === 'western' && <Globe className="w-4 h-4" />}
                </span>
                <span className="text-[10px] opacity-70 mt-2 font-bold uppercase tracking-tighter">
                  {plan.price} EGP • {Math.round(parseInt(plan.price.replace(',', '')) / (plan.id === 'elite' ? 35 : plan.id === 'pro' ? 25 : 15))} EGP/item • Cancel Anytime
                </span>
              </div>
            </Button>
          </Card>
        ))}
      </div>
    </Section>
  );
};

const MenuPreview = () => {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState('all');
  
  const filteredMeals = MEALS.filter(m => filter === 'all' || m.tags.includes(filter));

  return (
    <Section id="menu" title={t('menu.title')}>
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {['all', 'high-protein', 'keto', 'vegan', 'western'].map(f => {
          const count = f === 'all' ? MEALS.length : MEALS.filter(m => m.tags.includes(f)).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-bold transition-all flex flex-col items-center',
                filter === f 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700'
              )}
            >
              <div className="flex items-center gap-2">
                <span>{f === 'all' ? t('menu.filterAll') : t(`menu.filter${f.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('')}`)}</span>
                <span className="text-[10px] opacity-50">({count})</span>
              </div>
              {i18n.language === 'en' && f !== 'all' && (
                <span className="text-[10px] opacity-70">{t(`menu.tags.${f}`, { lng: 'ar' })}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredMeals.map((meal) => (
            <motion.div
              layout
              key={meal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full flex flex-col group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <MealImage 
                    src={meal.image} 
                    alt={i18n.language === 'ar' ? meal.ar.name : meal.en.name}
                  />
                  <div className="absolute top-4 right-4 flex gap-1">
                    {meal.tags.map(tag => (
                      <span key={tag} className={cn(
                        "px-2 py-1 rounded backdrop-blur-md text-white text-[10px] font-bold uppercase",
                        tag === 'western' ? "bg-amber-500/80" : "bg-black/50"
                      )}>
                        {t(`menu.tags.${tag}`)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-2">
                    <h3 className="text-lg font-bold">{i18n.language === 'ar' ? meal.ar.name : meal.en.name}</h3>
                    {i18n.language === 'en' && (
                      <p className="text-xs font-bold text-emerald-600/70 mt-1">{meal.ar.name}</p>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
                    {i18n.language === 'ar' ? meal.ar.desc : meal.en.desc}
                  </p>

                  <div className="mb-6">
                    <p className="text-[10px] font-bold uppercase opacity-50 mb-2">Highlights</p>
                    <div className="flex flex-wrap gap-1">
                      {['Fresh', 'Macro Balanced', 'Chef Prepared'].map(ing => (
                        <span key={ing} className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 text-[10px] font-medium">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mb-6 py-4"
                    onClick={() => {
                      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-xs font-bold">{t('menu.orderNow')} {i18n.language === 'en' && '(اطلب الآن)'}</span>
                      <span className="text-[8px] opacity-60 mt-1 uppercase tracking-widest">Macro Calculated • Daily Delivery</span>
                    </div>
                  </Button>

                  <div className="mt-auto border-t border-black/5 dark:border-white/5 pt-4">
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      <div className="text-center">
                        <p className="text-[10px] font-bold opacity-50 uppercase">{t('menu.macros.cal')}</p>
                        <p className="text-xs font-black">{meal.macros.cal}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-bold opacity-50 uppercase">{t('menu.macros.pro')}</p>
                        <p className="text-xs font-black">{meal.macros.p}g</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-bold opacity-50 uppercase">{t('menu.macros.carb')}</p>
                        <p className="text-xs font-black">{meal.macros.c}g</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-bold opacity-50 uppercase">{t('menu.macros.fat')}</p>
                        <p className="text-xs font-black">{meal.macros.f}g</p>
                      </div>
                    </div>
                    <div className="h-1 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden flex">
                      <div className="h-full bg-emerald-500" style={{ width: `${(meal.macros.p * 4 / meal.macros.cal) * 100}%` }} />
                      <div className="h-full bg-amber-500" style={{ width: `${(meal.macros.c * 4 / meal.macros.cal) * 100}%` }} />
                      <div className="h-full bg-rose-500" style={{ width: `${(meal.macros.f * 9 / meal.macros.cal) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
};

const Consultation = () => {
  const { t, i18n } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());
    console.log('Lead Captured:', payload);
    localStorage.setItem('mealprep_lead', JSON.stringify(payload));
    setFormData(payload);
    setIsSubmitted(true);
  };

  const getWhatsAppLink = () => {
    if (!formData) return '';
    const text = i18n.language === 'ar' 
      ? `أهلاً، عايز أستفسر عن اشتراك MealPrep Pro\nالاسم: ${formData.name}\nالهدف: ${formData.goal}\nالباقة: ${formData.plan}`
      : `Hi, I'd like to ask about MealPrep Pro subscription\nName: ${formData.name}\nGoal: ${formData.goal}\nPlan: ${formData.plan}`;
    return `https://wa.me/201119241396?text=${encodeURIComponent(text)}`;
  };

  return (
    <Section id="consultation" className="bg-emerald-600 text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <img src="/images/healthy/fresh-ingredients.jpg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">{t('consultation.title')}</h2>
          <p className="text-xl opacity-90 mb-8">{t('consultation.desc')}</p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-70">{t('contact.call')}</p>
                <a href="tel:+201119241396" className="text-xl font-bold">01119241396</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-70">{t('contact.whatsapp')}</p>
                <a href="https://wa.me/201119241396" className="text-xl font-bold">01119241396</a>
              </div>
            </div>
          </div>
        </div>

        <Card className="p-8 text-black dark:text-white">
          {!isSubmitted ? (
            <form id="consultation-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase opacity-50">{t('consultation.form.name')}</label>
                  <input required name="name" type="text" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-zinc-800 border-none focus:ring-2 ring-emerald-500" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase opacity-50">{t('consultation.form.phone')}</label>
                  <input required name="phone" type="tel" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-zinc-800 border-none focus:ring-2 ring-emerald-500" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase opacity-50">{t('consultation.form.goal')}</label>
                  <select name="goal" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-zinc-800 border-none focus:ring-2 ring-emerald-500">
                    <option value="lose">{t('consultation.form.goalOptions.lose')} (تخسيس)</option>
                    <option value="build">{t('consultation.form.goalOptions.build')} (بناء عضلات)</option>
                    <option value="healthy">{t('consultation.form.goalOptions.healthy')} (نمط حياة صحي)</option>
                    <option value="keto">{t('consultation.form.goalOptions.keto')} (دايت كيتو)</option>
                    <option value="vegan">{t('consultation.form.goalOptions.vegan')} (نظام نباتي)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase opacity-50">{t('consultation.form.plan')}</label>
                  <select id="plan-select" name="plan" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-zinc-800 border-none focus:ring-2 ring-emerald-500">
                    <option value="starter">Starter (المبتدئ)</option>
                    <option value="pro">Pro (المحترف)</option>
                    <option value="western">Western (الباقة الغربية)</option>
                    <option value="elite">Elite (النخبة)</option>
                    <option value="keto">Keto (كيتو)</option>
                    <option value="vegan">Vegan (نباتي)</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase opacity-50">{t('consultation.form.delivery')}</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="delivery" value="home" defaultChecked className="text-emerald-600" />
                    <span className="text-sm font-medium">{t('consultation.form.deliveryOptions.home')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="delivery" value="office" className="text-emerald-600" />
                    <span className="text-sm font-medium">{t('consultation.form.deliveryOptions.office')}</span>
                  </label>
                </div>
              </div>
              <Button type="submit" className="w-full py-4 text-lg">{t('consultation.form.submit')}</Button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('consultation.form.success')}</h3>
              <div className="flex flex-col gap-3">
                <Button onClick={() => window.open(getWhatsAppLink(), '_blank')} className="bg-[#25D366] hover:bg-[#128C7E] border-none">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t('consultation.form.whatsapp')}
                </Button>
                <Button variant="outline" onClick={() => window.location.href = `mailto:alnmkym36@gmail.com?subject=MealPrep Pro Consultation&body=Name: ${formData.name}%0AGoal: ${formData.goal}`}>
                  <Mail className="w-5 h-5 mr-2" />
                  {t('consultation.form.email')}
                </Button>
              </div>
            </motion.div>
          )}
        </Card>
      </div>
    </Section>
  );
};

const FAQ = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
  ];

  return (
    <Section id="faq" title={t('faq.title')}>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-black/5 dark:border-white/5">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between py-6 text-left"
            >
              <span className="text-lg font-bold">{faq.q}</span>
              <ChevronRight className={cn('w-5 h-5 transition-transform', openIndex === i && 'rotate-90')} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Footer = () => {
  const { t, i18n } = useTranslation();
  return (
    <footer className="bg-white dark:bg-zinc-950 pt-20 pb-10 px-6 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <a href="#" className="text-3xl font-black text-emerald-600 flex items-center gap-2 mb-6">
              <Leaf className="w-10 h-10" />
              {t('brand')}
            </a>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-sm mb-8">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#" aria-label="Instagram" className="px-4 py-2 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
                <span className="text-xs font-bold">Instagram</span>
              </a>
              <a href="#" aria-label="Facebook" className="px-4 py-2 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
                <span className="text-xs font-bold">Facebook</span>
              </a>
              <a href="#" aria-label="Twitter" className="px-4 py-2 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
                <span className="text-xs font-bold">Twitter</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-xs opacity-50">{t('nav.contact')}</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+201119241396" className="flex items-center gap-3 hover:text-emerald-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  01119241396
                </a>
              </li>
              <li>
                <a href="mailto:alnmkym36@gmail.com" className="flex items-center gap-3 hover:text-emerald-600 transition-colors">
                  <Mail className="w-4 h-4" />
                  alnmkym36@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 opacity-70">
                  <Clock className="w-4 h-4" />
                  {t('contact.hours')}
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-xs opacity-50">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-black/5 dark:border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-50">
          <p>© {new Date().getFullYear()} {t('brand')}. {t('footer.rights')}</p>
          <p>Healthy eating made simple for everyone in Egypt.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const text = isRtl 
    ? "أهلاً، عايز أستفسر عن اشتراك MealPrep Pro"
    : "Hi, I’d like to ask about MealPrep Pro subscription";
  return (
    <a
      href={`https://wa.me/201119241396?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95",
        isRtl ? "left-8" : "right-8"
      )}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  );
};

// --- Main App ---

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();

  const toggleLang = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(next);
  };

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-200 selection:text-emerald-900 transition-colors duration-500">
      <Header theme={theme} toggleTheme={toggleTheme} toggleLang={toggleLang} />
      
      <main>
        <Hero />
        <HowItWorks arTitle="إزاي بنشتغل" />
        <Benefits arTitle="المميزات" />
        <Pricing arTitle="الباقات" />
        <MenuPreview arTitle="المنيو" />
        <Consultation />
        <FAQ arTitle="الأسئلة الشائعة" />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
