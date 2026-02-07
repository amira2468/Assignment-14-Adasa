import { OnInit } from '@angular/core';
import { Info } from '../info/info';
import { Component } from '@angular/core';
@Component({
  selector: 'app-blog',templateUrl: './blog.html',styleUrls: ['./blog.css']
})
export class Blog implements OnInit {
  selectedCategory: string = 'all';

  postList: Info[] = [
    {
        id: 1,
      slug: "mastering-golden-hour-photography",
      title: "إتقان تصوير الساعة الذهبية: دليل شامل",
      excerpt: "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.",
      content: "الساعة الذهبية هي أكثر الأوقات سحراً للتصوير الفوتوغرافي. ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعماً ودافئاً وساحراً.\n\n## لماذا الساعة الذهبية؟\n\nالضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجاً طبيعياً والمناظر الطبيعية تتحول إلى لوحات فنية.\n\n## التحضير المسبق\n\nخطط لجلسة التصوير مسبقاً. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك. وصل قبل 30 دقيقة لاختيار أفضل زاوية.\n\n## إعدادات الكاميرا\n\nاستخدم ISO منخفض للحصول على أقل ضوضاء. فتحة العدسة تعتمد على ما تريد: f/1.8-f/2.8 للبورتريهات مع خلفية ضبابية، أو f/8-f/11 للمناظر الطبيعية الحادة.\n\n## التكوين الفني\n\nضع الشمس خلف موضوعك للحصول على تأثير الإضاءة الخلفية الساحر. أو استخدمها كمصدر جانبي لإبراز الملمس والعمق.\n\n## الخلاصة\n\nالساعة الذهبية هي هدية للمصورين. استغلها جيداً وستحصل على صور لا تُنسى تتميز بجمالها الطبيعي.",
      category: "إضاءة",
      author: {
        name: "سالم أحمد",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        role: "مصور محترف"
      },
      image: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop",
      date: "2026-01-15",
      readTime: "8 دقائق للقراءة",
      featured: true,
      tags: ["إضاءة", "الساعة الذهبية", "تصوير خارجي"]
    },
{
  id: 2,
  slug: 'portrait-photography-secrets',
  title: 'أسرار تصوير البورتريه: كيف تلتقط روح الشخصية',
  excerpt: 'اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية.',
  content: `تصوير البورتريه هو فن التقاط جوهر الإنسان في صورة واحدة. ليس مجرد توثيق الملامح، بل كشف القصة خلف العيون.
## التواصل مع الموضوع
قبل أن تمسك الكاميرا، تحدث مع الشخص. اجعله يشعر بالراحة. الابتسامة الحقيقية والنظرة الطبيعية تأتي فقط عندما يثق بك الموضوع.

## اختيار العدسة المناسبة
عدسات 85mm و 50mm هي الكلاسيكيات لتصوير البورتريه...

## الخلاصة
البورتريه الناجح يحكي قصة.`,
  category: 'بورتريه',
  author: {
    name: 'محمد علي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    role: 'مصور بورتريه'
  },
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
  date: '2026-01-12',
  readTime: '6 دقائق للقراءة',
  featured: true,
  tags: ['بورتريه', 'تصوير أشخاص', 'إضاءة طبيعية']
},
{
  id: 3,
  slug: 'landscape-photography-guide',
  title: 'دليل تصوير المناظر الطبيعية: من المبتدئ إلى المحترف',
  excerpt: 'استكشف تقنيات تصوير المناظر الطبيعية الخلابة وكيفية التقاط جمال الطبيعة بعدستك.',
  content: `تصوير المناظر الطبيعية هو رحلة إلى قلب الطبيعة...

## المعدات الأساسية
حامل ثلاثي قوي ضروري...

## الخلاصة
كل صورة هي ذكرى من رحلة لا تُنسى.`,
  category: 'مناظر طبيعية',
  author: {
    name: 'إبراهيم حسن',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    role: 'مصور طبيعة'
  },
  image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
  date: '2026-01-10',
  readTime: '10 دقائق للقراءة',
  featured: true,
  tags: ['مناظر طبيعية', 'تصوير خارجي', 'طبيعة']
},
{
  id: 4,
  slug: 'camera-settings-basics',
  title: 'أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي',
  excerpt: 'افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم الكامل في صورك.',
  content: `مثلث التعريض الضوئي هو أساس كل صورة ناجحة...

## الخلاصة
إتقان مثلث التعريض يفتح لك عالماً من الإبداع.`,
  category: 'تقنيات',
  author: {
    name: 'داود خالد',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    role: 'مدرب تصوير'
  },
  image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop',
  date: '2026-01-08',
  readTime: '7 دقائق للقراءة',
  featured: false,
  tags: ['إعدادات الكاميرا', 'مبتدئين', 'تقنيات']
},
{
  id: 5,
  slug: 'photo-composition-rules',
  title: 'قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية',
  excerpt: 'تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون لإنشاء صور مؤثرة بصرياً.',
  content: `التكوين هو الفرق بين صورة عادية وصورة استثنائية...

## الخلاصة
التكوين مهارة تتطور مع الممارسة.`,
  category: 'تقنيات',
  author: {
    name: 'ليث محمود',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    role: 'فنان بصري'
  },
  image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop',
  date: '2026-01-05',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['تكوين', 'قواعد التصوير', 'فن']
},
{
  id: 6,
  slug: 'mobile-photography-tips',
  title: 'تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك',
  excerpt: 'اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية.',
  content: `أفضل كاميرا هي التي معك دائماً...

## الخلاصة
هاتفك أداة إبداعية قوية.`,
  category: 'معدات',
  author: {
    name: 'جمال عبدالله',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face',
    role: 'مصور ومراجع تقني'
  },
  image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop',
  date: '2026-01-03',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['تصوير الهاتف', 'نصائح', 'مبتدئين']
},
{
  id: 7,
  slug: 'night-photography-techniques',
  title: 'تصوير الليل والنجوم: دليلك لالتقاط سماء الليل',
  excerpt: 'تعلم كيفية تصوير النجوم ودرب التبانة.',
  content: `تصوير الليل عالم ساحر مليء بالتحديات...

## الخلاصة
كل مجهود يستحق عندما ترى درب التبانة في صورتك.`,
  category: 'إضاءة',
  author: {
    name: 'خالد الفيصل',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
    role: 'مصور فلكي'
  },
  image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=400&fit=crop',
  date: '2026-01-01',
  readTime: '11 دقائق للقراءة',
  featured: false,
  tags: ['تصوير ليلي', 'نجوم', 'درب التبانة']
},
{
  id: 8,
  slug: 'street-photography-guide',
  title: 'تصوير الشارع: فن التقاط الحياة اليومية',
  excerpt: 'اكتشف أسرار تصوير الشارع.',
  content: `تصوير الشارع هو فن التقاط الحياة كما هي...

## الخلاصة
اخرج بكاميرتك اليوم واستكشف مدينتك.`,
  category: 'بورتريه',
  author: {
    name: 'نادر سعيد',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop&crop=face',
    role: 'مصور شوارع'
  },
  image: 'https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=800&h=400&fit=crop',
  date: '2025-12-28',
  readTime: '7 دقائق للقراءة',
  featured: false,
  tags: ['تصوير شوارع', 'توثيق', 'حياة يومية']
},
{
  id: 9,
  slug: 'food-photography-basics',
  title: 'تصوير الطعام: كيف تجعل أطباقك تبدو شهية',
  excerpt: 'تعلم تقنيات تصوير الطعام الاحترافية.',
  content: `تصوير الطعام فن يجمع بين الطهي والتصوير...

## الخلاصة
ابدأ بوجباتك اليومية وطور مهاراتك.`,
  category: 'تقنيات',
  author: {
    name: 'هاني الشمري',
    avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&h=100&fit=crop&crop=face',
    role: 'مصور طعام'
  },
  image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=400&fit=crop',
  date: '2025-12-25',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['تصوير طعام', 'تنسيق', 'إضاءة']
},
{
  id: 10,
  slug: 'wildlife-photography-tips',
  title: 'تصوير الحياة البرية: كيف تلتقط عجائب الطبيعة',
  excerpt: 'دليل شامل لتصوير الحيوانات في بيئتها الطبيعية.',
  content: `تصوير الحياة البرية تحدٍ مثير يجمع بين المغامرة والفن...

## الخلاصة
كل يوم في الطبيعة يعلمك شيئاً جديداً.`,
  category: 'مناظر طبيعية',
  author: {
    name: 'عمر الراشد',
    avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face',
    role: 'مصور حياة برية'
  },
  image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&h=400&fit=crop',
  date: '2025-12-22',
  readTime: '10 دقائق للقراءة',
  featured: false,
  tags: ['حياة برية', 'طبيعة', 'حيوانات']
},
{
  id: 11,
  slug: 'black-white-photography',
  title: 'التصوير بالأبيض والأسود: فن الضوء والظل',
  excerpt: 'اكتشف جمال التصوير أحادي اللون وكيفية إنشاء صور قوية بدون ألوان.',
  content: `التصوير بالأبيض والأسود يجرد الصورة من الألوان ليكشف عن جوهرها: الضوء والظل والشكل والعاطفة.

## لماذا الأبيض والأسود؟
إزالة الألوان تزيل التشتت وتركز الانتباه على العناصر الأساسية.

## متى تختار الأبيض والأسود
المشاهد ذات التباين العالي، البورتريهات العاطفية، العمارة، الطقس الدرامي.

## الخلاصة
الأبيض والأسود حضور قوي للضوء.`,
  category: 'تقنيات',
  author: {
    name: 'فارس العلي',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=face',
    role: 'فنان فوتوغرافي'
  },
  image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=800&h=400&fit=crop',
  date: '2025-12-20',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['أبيض وأسود', 'تباين', 'فن']
},
{
  id: 12,
  slug: 'photo-editing-lightroom',
  title: 'أساسيات تعديل الصور في Lightroom',
  excerpt: 'تعلم كيفية استخدام Adobe Lightroom لتحسين صورك.',
  content: `Lightroom هو المعيار الذهبي لتعديل الصور.

## التعديلات الأساسية
ابدأ بتصحيح التعريض وتوازن اللون الأبيض.

## الخلاصة
تعديل الصور جزء أساسي من التصوير الرقمي.`,
  category: 'معدات',
  author: {
    name: 'سامي الحربي',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop&crop=face',
    role: 'خبير تعديل صور'
  },
  image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&h=400&fit=crop',
  date: '2025-12-18',
  readTime: '12 دقائق للقراءة',
  featured: false,
  tags: ['Lightroom', 'تعديل صور', 'برامج']
},
{
  id: 13,
  slug: 'macro-photography-world',
  title: 'عالم التصوير الماكرو: اكتشف التفاصيل الخفية',
  excerpt: 'انغمس في عالم التفاصيل الصغيرة.',
  content: `التصوير الماكرو يكشف عالماً خفياً من الجمال.

## المعدات
عدسة ماكرو أو أنابيب تمديد.

## الخلاصة
الماكرو يغير طريقة رؤيتك للعالم.`,
  category: 'تقنيات',
  author: {
    name: 'رامي الخطيب',
    avatar: 'https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=100&h=100&fit=crop&crop=face',
    role: 'مصور ماكرو'
  },
  image: 'https://images.unsplash.com/photo-1550159930-40066082a4fc?w=800&h=400&fit=crop',
  date: '2025-12-15',
  readTime: '10 دقائق للقراءة',
  featured: false,
  tags: ['ماكرو', 'تفاصيل', 'حشرات']
},
{
  id: 14,
  slug: 'long-exposure-photography',
  title: 'التعريض الطويل: كيف تصور الحركة والزمن',
  excerpt: 'تقنيات إبداعية للتعريض الطويل.',
  content: `التعريض الطويل يحول الزمن إلى لوحات فنية.

## الخلاصة
الزمن يصبح مادة تشكلها بإبداعك.`,
  category: 'إضاءة',
  author: {
    name: 'باسم المصري',
    avatar: 'https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?w=100&h=100&fit=crop&crop=face',
    role: 'مصور فني'
  },
  image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=400&fit=crop',
  date: '2025-12-12',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['تعريض طويل', 'ND فلتر', 'إبداع']
},
{
  id: 15,
  slug: 'wedding-photography-guide',
  title: 'تصوير حفلات الزفاف: دليل المصور المحترف',
  excerpt: 'أساسيات تصوير حفلات الزفاف.',
  content: `تصوير الزفاف مسؤولية كبيرة.

## الخلاصة
إنه تحدٍ كبير لكنه فرصة لخلق فن يدوم.`,
  category: 'بورتريه',
  author: {
    name: 'منصور الزهراني',
    avatar: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=100&h=100&fit=crop&crop=face',
    role: 'مصور زفاف'
  },
  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop',
  date: '2025-12-10',
  readTime: '11 دقائق للقراءة',
  featured: false,
  tags: ['زفاف', 'مناسبات', 'احترافي']
},
{
  id: 16,
  slug: 'drone-photography-basics',
  title: 'التصوير بالدرون: منظور جديد للعالم',
  excerpt: 'تعلم أساسيات التصوير الجوي.',
  content: `التصوير بالدرون يفتح آفاقاً جديدة.

## الخلاصة
اكتشف عالماً جديداً من الجمال.`,
  category: 'معدات',
  author: {
    name: 'فيصل الدوسري',
    avatar: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=100&h=100&fit=crop&crop=face',
    role: 'مصور جوي'
  },
  image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=400&fit=crop',
  date: '2025-12-08',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['درون', 'تصوير جوي', 'DJI']
},
{
  id: 17,
  slug: 'product-photography-essentials',
  title: 'تصوير المنتجات: أساسيات التصوير التجاري',
  excerpt: 'كيفية تصوير المنتجات باحتراف.',
  content: `تصوير المنتجات صورة تبيع نفسها.

## الخلاصة
صور احترافية تعني مبيعات أعلى.`,
  category: 'تقنيات',
  author: {
    name: 'لؤي الصالح',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=face',
    role: 'مصور تجاري'
  },
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=400&fit=crop',
  date: '2025-12-05',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['تصوير منتجات', 'تجاري', 'استوديو']
},
{
  id: 18,
  slug: 'architecture-photography',
  title: 'تصوير العمارة: كيف تلتقط روح المباني',
  excerpt: 'تقنيات تصوير المباني بطريقة فنية.',
  content: `تصوير العمارة يحول المباني إلى أعمال فنية.

## الخلاصة
كل مبنى له شخصية.`,
  category: 'مناظر طبيعية',
  author: {
    name: 'طارق النعيمي',
    avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=100&h=100&fit=crop&crop=face',
    role: 'مصور معماري'
  },
  image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=400&fit=crop',
  date: '2025-12-02',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['عمارة', 'مباني', 'هندسة']
},
{
  id: 19,
  slug: 'sports-action-photography',
  title: 'تصوير الرياضة والحركة: تجميد اللحظة الحاسمة',
  excerpt: 'تقنيات تصوير الحركة السريعة.',
  content: `تصوير الرياضة يتطلب سرعة بديهة.

## الخلاصة
كل مباراة فرصة للتعلم.`,
  category: 'بورتريه',
  author: {
    name: 'أحمد الشهري',
    avatar: 'https://images.unsplash.com/photo-1580518324671-c2f0833a3af3?w=100&h=100&fit=crop&crop=face',
    role: 'مصور رياضي'
  },
  image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop',
  date: '2025-11-28',
  readTime: '10 دقائق للقراءة',
  featured: false,
  tags: ['رياضة', 'حركة', 'سرعة']
},
{
  id: 20,
  slug: 'flash-photography-basics',
  title: 'أساسيات التصوير بالفلاش: تحكم كامل في الإضاءة',
  excerpt: 'تعلم استخدام الفلاش الخارجي باحتراف.',
  content: `الفلاش أداة قوية للتحكم في الإضاءة.

## الخلاصة
الممارسة هي المفتاح.`,
  category: 'إضاءة',
  author: {
    name: 'ماجد القحطاني',
    avatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=100&h=100&fit=crop&crop=face',
    role: 'مصور استوديو'
  },
  image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=400&fit=crop',
  date: '2025-11-25',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['فلاش', 'إضاءة صناعية', 'Speedlight']
},
{
  id: 21,
  slug: 'travel-photography-tips',
  title: 'تصوير السفر: كيف توثق رحلاتك بصور لا تُنسى',
  excerpt: 'نصائح عملية لتصوير السفر.',
  content: `تصوير السفر يجعل الرحلة أكثر عمقاً.

## الخلاصة
السفر بكاميرا تجربة مختلفة.`,
  category: 'مناظر طبيعية',
  author: {
    name: 'ياسر العتيبي',
    avatar: 'https://images.unsplash.com/photo-1590086782957-93c06ef21604?w=100&h=100&fit=crop&crop=face',
    role: 'مصور رحالة'
  },
  image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
  date: '2025-11-22',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['سفر', 'رحلات', 'توثيق']
},
{
  id: 22,
  slug: 'color-theory-photography',
  title: 'نظرية الألوان في التصوير: كيف تستخدم الألوان بذكاء',
  excerpt: 'افهم تأثير الألوان على المشاعر.',
  content: `الألوان لغة بصرية قوية.

## الخلاصة
الوعي بالألوان يغير طريقة رؤيتك.`,
  category: 'تقنيات',
  author: {
    name: 'دحام الحسيني',
    avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=100&h=100&fit=crop&crop=face',
    role: 'فنان بصري'
  },
  image: 'https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=800&h=400&fit=crop',
  date: '2025-11-18',
  readTime: '7 دقائق للقراءة',
  featured: false,
  tags: ['ألوان', 'نظرية', 'تكوين']
},
   {
  id: 23,
  slug: 'newborn-baby-photography',
  title: 'تصوير المواليد: فن التقاط البراءة',
  excerpt: 'تعلم تقنيات تصوير الأطفال حديثي الولادة بأمان واحترافية.',
  content: `تصوير المواليد تخصص رقيق يتطلب صبراً وحذراً ومهارة. كل طفل فريد وكل جلسة مغامرة جديدة.

## السلامة أولاً
سلامة الطفل فوق كل اعتبار. لا تضعه في أوضاع غير آمنة. اغسل يديك دائماً. حافظ على دفء الغرفة (حوالي 26-28 درجة).

## التوقيت المثالي
أفضل عمر للتصوير: 5-14 يوم. الطفل لا يزال نعساً ومرناً. بعد ذلك يصبح أكثر يقظة وصعوبة في الوضعيات.

## البيئة المريحة
ضوضاء بيضاء تهدئ الطفل. إضاءة ناعمة طبيعية. تجنب الفلاش. اجعل الأهل قريبين للراحة النفسية.

## الأوضاع الآمنة
وضع السلة والتكور الكلاسيكي آمن ومحبوب. تجنب الأوضاع المعقدة التي تراها في Pinterest - كثير منها مركب في الفوتوشوب.

## الإكسسوارات والألوان
ألوان هادئة وإكسسوارات بسيطة. الطفل هو النجم. تجنب الإفراط في الديكور الذي يشتت الانتباه.

## الخلاصة
تصوير المواليد مسؤولية كبيرة ومكافأة أكبر. كل صورة ذكرى ستعتز بها العائلة للأبد.`,
  category: 'بورتريه',
  author: {
    name: 'نايف المطيري',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop&crop=face',
    role: 'مصور مواليد'
  },
  image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&h=400&fit=crop',
  date: '2025-11-15',
  readTime: '10 دقائق للقراءة',
  featured: false,
  tags: ['مواليد', 'أطفال', 'بورتريه']
},
{
  id: 24,
  slug: 'real-estate-photography',
  title: 'تصوير العقارات: كيف تجعل المنزل يبيع نفسه',
  excerpt: 'تعلم تقنيات تصوير العقارات التي تجعل المنازل تبدو أفضل ما يمكن.',
  content: `تصوير العقارات مجال مربح ومطلوب. صورة جيدة يمكن أن تكون الفرق بين بيع سريع وعقار راكد.

## المعدات الأساسية
عدسة واسعة الزاوية (16-35mm) ضرورية لإظهار المساحات. حامل ثلاثي لصور حادة ومستوية. فلاش للتحكم في الإضاءة.

## تحضير المكان
نظف وأزل الفوضى. أضف لمسات بسيطة: زهور، مجلات، فوط مرتبة. افتح الستائر والأبواب لإظهار التدفق.

## الإضاءة المتوازنة
التحدي: موازنة ضوء النوافذ الساطع مع الداخل المظلم. استخدم HDR أو إضاءة إضافية. تجنب النوافذ المحترقة.

## الزوايا الصحيحة
صور من زاوية الغرفة لإظهار أكبر مساحة. ارتفاع الكاميرا حوالي 120 سم. أبقِ الخطوط العمودية مستقيمة.

## التصوير الخارجي
الساعة الزرقاء مع أضواء المنزل مضاءة تخلق صوراً دافئة ومرحبة. صور الحديقة والمسبح والمرافق.

## الخلاصة
تصوير العقارات يجمع بين التقنية والتسويق. افهم ما يريد المشتري رؤيته وقدمه بأفضل صورة.`,
  category: 'تقنيات',
  author: {
    name: 'عبدالله الغامدي',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&crop=face',
    role: 'مصور عقارات'
  },
  image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=400&fit=crop',
  date: '2025-11-12',
  readTime: '8 دقائق للقراءة',
  featured: false,
  tags: ['عقارات', 'تجاري', 'واسع الزاوية']
},
{
  id: 25,
  slug: 'raw-vs-jpeg-explained',
  title: 'RAW مقابل JPEG: متى تستخدم كلاً منهما',
  excerpt: 'افهم الفرق بين صيغتي الصور الأكثر شيوعاً واختر الأنسب لاحتياجاتك.',
  content: `الجدل بين RAW و JPEG قديم قدم التصوير الرقمي. لكل منهما مكانه ووقته.

## ما هو RAW؟
RAW هو كل البيانات التي التقطها المستشعر بدون معالجة. ملف كبير يحتوي على أقصى معلومات ممكنة. يتطلب معالجة لاحقة.

## ما هو JPEG؟
JPEG ملف مضغوط ومعالج في الكاميرا. أصغر حجماً وجاهز للاستخدام مباشرة. لكنه يفقد بعض البيانات.

## مزايا RAW
مرونة هائلة في التعديل. تصحيح التعريض بسهولة. تعديل توازن اللون الأبيض بعد التصوير. استعادة تفاصيل من الظلال والإبرازات.

## مزايا JPEG
ملفات صغيرة = مساحة أكبر. جاهز للمشاركة مباشرة. معالجة الكاميرا غالباً ممتازة.

## متى تستخدم كلاً منهما
RAW: التصوير الاحترافي، الإضاءة الصعبة.
JPEG: اللقطات اليومية، السرعة مطلوبة.

## الخلاصة
جرب كليهما واختر ما يناسب أسلوبك.`,
  category: 'معدات',
  author: {
    name: 'كريم الفهد',
    avatar: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=100&h=100&fit=crop&crop=face',
    role: 'خبير تقني'
  },
  image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop',
  date: '2025-11-08',
  readTime: '6 دقائق للقراءة',
  featured: false,
  tags: ['RAW', 'JPEG', 'صيغ الصور']
},
{
  id: 26,
  slug: 'self-portrait-photography',
  title: 'تصوير البورتريه الذاتي: كن موضوعك الخاص',
  excerpt: 'تعلم كيف تصور نفسك بشكل احترافي وإبداعي.',
  content: `البورتريه الذاتي فن قديم.

## لماذا البورتريه الذاتي؟
تدريب مجاني، وتعبير فني، وتطوير مهارات.

## الخلاصة
رحلة اكتشاف ذات.`,
  category: 'بورتريه',
  author: {
    name: 'سلطان الراجحي',
    avatar: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=100&h=100&fit=crop&crop=face',
    role: 'فنان تصوير'
  },
  image: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800&h=400&fit=crop',
  date: '2025-11-05',
  readTime: '7 دقائق للقراءة',
  featured: false,
  tags: ['بورتريه ذاتي', 'إبداع']
},
{
  id: 27,
  slug: 'lens-guide-beginners',
  title: 'دليل العدسات للمبتدئين',
  excerpt: 'كيف تختار عدستك الأولى.',
  content: `العدسة أهم من الكاميرا.

## الخلاصة
ابدأ بعدسة واحدة واتقنها.`,
  category: 'معدات',
  author: {
    name: 'فهد السبيعي',
    avatar: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=100&h=100&fit=crop&crop=face',
    role: 'مراجع معدات'
  },
  image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&h=400&fit=crop',
  date: '2025-11-02',
  readTime: '9 دقائق للقراءة',
  featured: false,
  tags: ['عدسات', 'معدات', 'مبتدئين']
},
    {
      id: 28,
      slug: "minimalist-photography",
      title: "التصوير البسيط (Minimalist): قوة الفراغ",
      excerpt: "اكتشف جمال البساطة في التصوير وكيف تخلق صوراً قوية بعناصر قليلة.",
      content: "الأقل هو الأكثر. التصوير البسيط يزيل كل ما هو غير ضروري ليتحدث الجوهر.\n\n## فلسفة البساطة\n\nكل عنصر في الصورة يجب أن يكون له غرض. إذا لم يضف شيئاً، فهو يطرح. الفراغ ليس خالياً - إنه يتنفس.\n\n## المساحة السلبية\n\nالفراغ حول الموضوع يعطيه قوة وهيبة. لا تخف من ترك 80% من الإطار فارغاً. الموضوع الصغير في فراغ كبير يجذب الانتباه.\n\n## الخطوط والأشكال\n\nالتصوير البسيط يعتمد على الهندسة. خط واحد، شكل واحد، نمط متكرر. البساطة في العناصر، القوة في التنفيذ.\n\n## الألوان المحدودة\n\nألوان قليلة أو لون واحد. الأبيض والأسود طبيعي للبساطة. لون واحد مع خلفية محايدة.\n\n## إيجاد المواضيع\n\nالمباني الحديثة، السماء الفارغة، الأشياء اليومية المعزولة. البساطة في كل مكان لمن يعرف كيف ينظر.\n\n## الخلاصة\n\nالتصوير البسيط ليس سهلاً. إزالة العناصر أصعب من إضافتها. لكن النتيجة صور لا تُنسى.",
      category: "تقنيات",
      author: {
        name: "راشد الجاسر",
        avatar: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=100&h=100&fit=crop&crop=face",
        role: "فنان بصري"
      },
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&h=400&fit=crop",
      date: "2025-10-28",
      readTime: "6 دقائق للقراءة",
      featured: false,
      tags: ["بساطة", "Minimalist", "تكوين"]
    }
  ];
  filteredPosts: Info[] = [];

  ngOnInit() {
    this.filteredPosts = [...this.postList];
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;

    if(category === 'all') {
      this.filteredPosts = [...this.postList];
    } else {
      this.filteredPosts = this.postList.filter(post =>
        post.category === category || (post.tags && post.tags.includes(category))
      );
    }
  }
}

