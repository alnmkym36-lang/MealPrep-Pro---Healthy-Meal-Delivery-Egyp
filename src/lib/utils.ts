import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const MEALS = [
  {
    id: 'chicken-rice',
    image: '/images/meals/chicken-rice.jpg',
    en: { name: 'Grilled Chicken & Basmati', desc: 'Lean chicken breast with spiced basmati rice and steamed veggies.' },
    ar: { name: 'فراخ مشوية وأرز بسمتي', desc: 'صدور فراخ مشوية مع أرز بسمتي مبهر وخضار سوتيه.' },
    macros: { cal: 450, p: 40, c: 45, f: 8 },
    tags: ['high-protein']
  },
  {
    id: 'salmon-sweetpotato',
    image: '/images/meals/salmon-sweetpotato.jpg',
    en: { name: 'Salmon & Sweet Potato', desc: 'Fresh grilled salmon fillet with roasted sweet potato wedges.' },
    ar: { name: 'سلمون وبطاطا حلوة', desc: 'فيليه سلمون مشوي طازة مع ودجز بطاطا حلوة مشوية.' },
    macros: { cal: 520, p: 35, c: 30, f: 22 },
    tags: ['high-protein', 'keto']
  },
  {
    id: 'steak-broccoli',
    image: '/images/meals/steak-broccoli.jpg',
    en: { name: 'Steak & Broccoli', desc: 'Tender beef steak with garlic butter broccoli and mash.' },
    ar: { name: 'ستيك وبروكلي', desc: 'ستيك لحم بقري طري مع بروكلي بالزبدة والثوم وبيوريه.' },
    macros: { cal: 580, p: 45, c: 20, f: 28 },
    tags: ['high-protein', 'keto']
  },
  {
    id: 'chicken-pasta',
    image: '/images/meals/chicken-pasta.jpg',
    en: { name: 'Healthy Chicken Pasta', desc: 'Whole wheat pasta with grilled chicken in light tomato sauce.' },
    ar: { name: 'مكرونة فراخ صحية', desc: 'مكرونة قمح كامل مع فراخ مشوية في صوص طماطم خفيف.' },
    macros: { cal: 480, p: 38, c: 55, f: 10 },
    tags: ['high-protein', 'western']
  },
  {
    id: 'healthy-burger',
    image: '/images/meals/chicken-rice.jpg',
    en: { name: 'Healthy Beef Burger', desc: 'Lean beef patty on a whole wheat bun with fresh veggies and light sauce.' },
    ar: { name: 'برجر لحم صحي', desc: 'قطعة لحم بقري خفيفة في عيش قمح كامل مع خضروات طازة وصوص خفيف.' },
    macros: { cal: 520, p: 34, c: 40, f: 22 },
    tags: ['high-protein', 'western']
  },
  {
    id: 'kofta-rice',
    image: '/images/meals/kofta-rice.jpg',
    en: { name: 'Lean Beef Kofta', desc: 'Grilled lean beef kofta with brown rice and fresh salad.' },
    ar: { name: 'كفتة لحم خفيفة', desc: 'كفتة لحم بقري مشوية مع أرز بني وسلطة طازة.' },
    macros: { cal: 510, p: 42, c: 40, f: 18 },
    tags: ['high-protein']
  },
  {
    id: 'shrimp-quinoa',
    image: '/images/meals/shrimp-quinoa.jpg',
    en: { name: 'Garlic Shrimp & Quinoa', desc: 'Sautéed garlic shrimp served over fluffy protein-rich quinoa.' },
    ar: { name: 'جمبري بالثوم وكينوا', desc: 'جمبري سوتيه بالثوم بيتقدم فوق كينوا غنية بالبروتين.' },
    macros: { cal: 420, p: 32, c: 35, f: 12 },
    tags: ['high-protein', 'vegan-friendly']
  },
  {
    id: 'curry-brownrice',
    image: '/images/meals/curry-brownrice.jpg',
    en: { name: 'Chicken Curry', desc: 'Mild coconut chicken curry with steamed brown rice.' },
    ar: { name: 'كاري فراخ', desc: 'كاري فراخ بحليب جوز الهند مع أرز بني مطهو على البخار.' },
    macros: { cal: 490, p: 36, c: 50, f: 14 },
    tags: ['high-protein']
  },
  {
    id: 'fish-veggies',
    image: '/images/meals/fish-veggies.jpg',
    en: { name: 'White Fish & Veggies', desc: 'Baked white fish fillet with a medley of seasonal vegetables.' },
    ar: { name: 'سمك أبيض وخضار', desc: 'فيليه سمك أبيض مخبوز مع تشكيلة خضروات موسمية.' },
    macros: { cal: 380, p: 34, c: 15, f: 10 },
    tags: ['high-protein', 'keto']
  },
  {
    id: 'oats-fruits',
    image: '/images/meals/oats-fruits.jpg',
    en: { name: 'Overnight Oats', desc: 'Creamy oats with fresh berries, nuts, and a hint of honey.' },
    ar: { name: 'شوفان بالفواكه', desc: 'شوفان كريمي مع توت طازة ومكسرات ولمسة عسل.' },
    macros: { cal: 350, p: 12, c: 55, f: 8 },
    tags: ['vegan']
  },
  {
    id: 'protein-pancakes',
    image: '/images/meals/protein-pancakes.jpg',
    en: { name: 'Protein Pancakes', desc: 'Fluffy pancakes made with whey protein and topped with banana.' },
    ar: { name: 'بانكيك بروتين', desc: 'بانكيك هش معمول ببروتين واي وعليه موز.' },
    macros: { cal: 410, p: 28, c: 45, f: 12 },
    tags: ['high-protein']
  },
  {
    id: 'greek-yogurt-berries',
    image: '/images/meals/greek-yogurt-berries.jpg',
    en: { name: 'Greek Yogurt Bowl', desc: 'High-protein Greek yogurt with granola and mixed berries.' },
    ar: { name: 'زبادي يوناني بالتوت', desc: 'زبادي يوناني عالي البروتين مع جرانولا وتوت مشكل.' },
    macros: { cal: 320, p: 24, c: 30, f: 6 },
    tags: ['high-protein']
  },
  {
    id: 'hummus-veggies',
    image: '/images/meals/hummus-veggies.jpg',
    en: { name: 'Hummus & Veggie Plate', desc: 'Smooth hummus with crunchy vegetable sticks and pita.' },
    ar: { name: 'حمص وخضروات', desc: 'حمص كريمي مع أصابع خضروات مقرمشة وعيش بيتا.' },
    macros: { cal: 280, p: 10, c: 35, f: 14 },
    tags: ['vegan']
  },
  {
    id: 'beef-quinoa',
    image: '/images/meals/shrimp-quinoa.jpg',
    en: { name: 'Beef & Quinoa Bowl', desc: 'Slices of lean beef served with colorful quinoa and black beans.' },
    ar: { name: 'بول لحم وكينوا', desc: 'شرائح لحم بقري خفيفة بتتقدم مع كينوا ملونة وفاصوليا سوداء.' },
    macros: { cal: 540, p: 38, c: 42, f: 16 },
    tags: ['high-protein']
  },
  {
    id: 'turkey-wrap',
    image: '/images/meals/chicken-rice.jpg',
    en: { name: 'Turkey & Avocado Wrap', desc: 'Whole wheat wrap with smoked turkey, avocado, and fresh greens.' },
    ar: { name: 'رول ديك رومي وأفوكادو', desc: 'رول قمح كامل مع ديك رومي مدخن وأفوكادو وخضروات طازة.' },
    macros: { cal: 430, p: 28, c: 35, f: 18 },
    tags: ['high-protein']
  },
  {
    id: 'beef-steak',
    image: '/images/meals/shrimp-quinoa.jpg',
    en: { name: 'Grilled Beef Steak', desc: 'Lean beef steak with roasted sweet potatoes and asparagus.' },
    ar: { name: 'ستيك لحم مشوي', desc: 'ستيك لحم بقري خفيف مع بطاطا حلوة مشوية وهليون.' },
    macros: { cal: 580, p: 45, c: 30, f: 22 },
    tags: ['high-protein', 'western']
  },
  {
    id: 'chicken-alfredo',
    image: '/images/meals/chicken-rice.jpg',
    en: { name: 'Healthy Chicken Alfredo', desc: 'Whole wheat pasta with grilled chicken in a light cauliflower-based alfredo sauce.' },
    ar: { name: 'فراخ ألفريدو صحية', desc: 'مكرونة قمح كامل مع فراخ مشوية في صوص ألفريدو خفيف معمول من القرنبيط.' },
    macros: { cal: 490, p: 36, c: 45, f: 12 },
    tags: ['high-protein', 'western']
  },
  {
    id: 'salmon-salad',
    image: '/images/meals/shrimp-quinoa.jpg',
    en: { name: 'Grilled Salmon Salad', desc: 'Fresh salmon fillet over a bed of mixed greens, walnuts, and balsamic glaze.' },
    ar: { name: 'سلطة سلمون مشوي', desc: 'فيليه سلمون طازة على سرير من الخضروات المشكلة وعين الجمل وصوص بلسميك.' },
    macros: { cal: 420, p: 32, c: 10, f: 28 },
    tags: ['keto', 'western']
  },
  {
    id: 'lentil-soup',
    image: '/images/meals/curry-brownrice.jpg',
    en: { name: 'Hearty Lentil Soup', desc: 'Traditional spiced lentil soup with a side of whole wheat toast.' },
    ar: { name: 'شوربة عدس مشبعة', desc: 'شوربة عدس تقليدية مبهرة مع توست قمح كامل.' },
    macros: { cal: 310, p: 18, c: 45, f: 4 },
    tags: ['vegan']
  }
];

export const TESTIMONIALS = [
  {
    name: { en: 'Ahmed Salem', ar: 'أحمد سالم' },
    role: { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    text: { en: 'Saved me 10 hours a week. No more cooking after long shifts!', ar: 'وفرلي 10 ساعات في الأسبوع. مفيش طبخ تاني بعد ورديات طويلة!' },
    result: { en: '-8kg in 2 months', ar: '-8 كيلو في شهرين' }
  },
  {
    name: { en: 'Sara Mahmoud', ar: 'سارة محمود' },
    role: { en: 'Working Mom', ar: 'أم عاملة' },
    text: { en: 'Finally, healthy meals my kids actually enjoy. Life saver!', ar: 'أخيراً، وجبات صحية ولادي بيحبوها فعلاً. أنقذت حياتي!' },
    result: { en: 'Healthier family', ar: 'عيلة صحية أكتر' }
  },
  {
    name: { en: 'Omar Khaled', ar: 'عمر خالد' },
    role: { en: 'Professional Athlete', ar: 'رياضي محترف' },
    text: { en: 'The macro precision is unmatched. Improved my performance by 30%.', ar: 'دقة الماكروز ملهاش مثيل. حسنت أدائي بنسبة 30%.' },
    result: { en: '+5kg lean muscle', ar: '+5 كيلو عضل صافي' }
  }
];
