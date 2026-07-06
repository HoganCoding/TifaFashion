export type Locale = "en" | "vi";

export const locales: Locale[] = ["en", "vi"];

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=80&fm=jpg&fit=crop&auto=format`;

// Real, freely-licensed editorial photography sourced from Unsplash
// (unsplash.com/license — free for commercial use, no attribution required).
// Swap any image value for real Tifa product photography once available.
export const images = {
  hero: unsplash("1782357090092-460739942281", 1920, 2400),
  atelier: unsplash("1753162658542-dd053c2b5196", 1200, 1500),
  aboutHero: unsplash("1753162658653-d33c53910d9e", 1920, 1080),
  looks: {
    "01": unsplash("1539533113208-f6df8cc8b543", 1200, 1500),
    "02": unsplash("1623580674393-edf6eb7090f8", 1200, 1500),
    "03": unsplash("1519085360753-af0119f7cbe7", 1200, 1500),
    "04": unsplash("1551381912-4e2e29c7fd17", 1200, 1200),
    "05": unsplash("1676716105765-e19fe6a01851", 1200, 1500),
    "06": unsplash("1765229279443-f9eec8ba945b", 1200, 1500),
    "07": unsplash("1779400202227-140d6b48a473", 1200, 1500),
    "08": unsplash("1549396555-3d107fd70c85", 1200, 1200),
    "09": unsplash("1603906650843-b58e94d9df4d", 1200, 1200),
  },
  journal: {
    "craft-of-silence": unsplash("1578353022142-09264fd64295", 1200, 900),
    "future-of-luxury": unsplash("1637536701306-3214e9cec64a", 1200, 900),
  },
};

export type Look = {
  id: string;
  title: string;
  category: string;
  aspect: "portrait" | "square";
  image: string;
};

type Content = {
  nav: { collection: string; story: string; contact: string };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    cta: string;
  };
  values: { title: string; detail: string }[];
  edit: { eyebrow: string; heading: string; viewAll: string };
  storyTeaser: { eyebrow: string; heading: string; body: string; cta: string };
  journalSection: { eyebrow: string; heading: string };
  journal: { id: string; title: string; excerpt: string; image: string }[];
  newsletterCta: { eyebrow: string; heading: string };
  newsletter: { placeholder: string; button: string; thanks: string };
  footer: {
    tagline: string;
    join: string;
    explore: string;
    follow: string;
    rights: string;
  };
  collectionPage: {
    eyebrow: string;
    heading: string;
    body: string;
    all: string;
  };
  collections: Look[];
  aboutPage: {
    eyebrow: string;
    heading: string;
    beginningEyebrow: string;
    beginningQuote: string;
    beginningBody1: string;
    beginningBody2: string;
    pullQuote: string;
    pullQuoteAttribution: string;
    craftEyebrow: string;
    craftHeading: string;
    craft: { title: string; copy: string }[];
  };
  contactPage: {
    eyebrow: string;
    heading: string;
    body: string;
    form: {
      name: string;
      email: string;
      subject: string;
      subjectOptions: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      thanksTitle: string;
      thanksBody: string;
    };
    boutiquesHeading: string;
  };
  boutiques: { city: string; address: string }[];
};

const en: Content = {
  nav: { collection: "Collection", story: "Story", contact: "Contact" },
  hero: {
    eyebrow: "Fall / Winter Collection",
    titleLine1: "Timeless Luxury,",
    titleLine2: "Reimagined.",
    body: "Each Tifa piece is conceived to outlast the season it was born in — crafted by hand, in limited number, for those who choose permanence over trend.",
    cta: "Explore the Collection",
  },
  values: [
    { title: "Ethically Sourced", detail: "Every textile is traced to its origin and certified fair-trade." },
    { title: "Made to Last", detail: "Constructed by master ateliers using century-old techniques." },
    { title: "Limited Edition", detail: "Each collection is produced in small, numbered runs." },
    { title: "Timeless Design", detail: "Silhouettes built to outlive the season they were born in." },
  ],
  edit: {
    eyebrow: "The Edit",
    heading: "A curated selection from the current collection.",
    viewAll: "View full lookbook",
  },
  storyTeaser: {
    eyebrow: "Our Story",
    heading: "Founded on the belief that true luxury is quiet.",
    body: "Tifa Fashion was born from a single atelier in Florence, where a small team of artisans still cut, drape, and finish every piece by hand. Two decades later, that discipline remains unchanged.",
    cta: "Discover our heritage",
  },
  journalSection: {
    eyebrow: "Journal",
    heading: "Notes on craft, design, and permanence.",
  },
  journal: [
    {
      id: "craft-of-silence",
      title: "The Craft of Silence: Inside Our Atelier",
      excerpt: "A quiet workshop in Florence where every stitch is placed by hand — and why that matters more than ever.",
      image: images.journal["craft-of-silence"],
    },
    {
      id: "future-of-luxury",
      title: "What Luxury Means in an Age of Excess",
      excerpt: "Our creative director on restraint, permanence, and designing for the next hundred years.",
      image: images.journal["future-of-luxury"],
    },
  ],
  newsletterCta: {
    eyebrow: "Stay Informed",
    heading: "Be the first to know of new arrivals and private events.",
  },
  newsletter: {
    placeholder: "Your email address",
    button: "Subscribe",
    thanks: "Thank you — welcome to the house of Tifa.",
  },
  footer: {
    tagline: "Timeless silhouettes, ethically sourced fabrics, and limited-edition craftsmanship for the modern connoisseur.",
    join: "Join the house",
    explore: "Explore",
    follow: "Follow",
    rights: "All rights reserved.",
  },
  collectionPage: {
    eyebrow: "Fall / Winter",
    heading: "The Full Collection",
    body: "Nine looks, each produced in a numbered, limited run. Filter by category to explore the pieces that define this season.",
    all: "All",
  },
  collections: [
    { id: "01", title: "The Ivory Coat", category: "Outerwear", aspect: "portrait", image: images.looks["01"] },
    { id: "02", title: "Silk Column Dress", category: "Eveningwear", aspect: "portrait", image: images.looks["02"] },
    { id: "03", title: "Tailored Wool Suit", category: "Ready-to-Wear", aspect: "portrait", image: images.looks["03"] },
    { id: "04", title: "Cashmere Wrap", category: "Accessories", aspect: "square", image: images.looks["04"] },
    { id: "05", title: "The Atelier Trench", category: "Outerwear", aspect: "portrait", image: images.looks["05"] },
    { id: "06", title: "Draped Satin Gown", category: "Eveningwear", aspect: "portrait", image: images.looks["06"] },
    { id: "07", title: "Structured Blazer", category: "Ready-to-Wear", aspect: "portrait", image: images.looks["07"] },
    { id: "08", title: "Leather Gloves", category: "Accessories", aspect: "square", image: images.looks["08"] },
    { id: "09", title: "The Heritage Scarf", category: "Accessories", aspect: "square", image: images.looks["09"] },
  ],
  aboutPage: {
    eyebrow: "Since 2004",
    heading: "Luxury, in its most honest form.",
    beginningEyebrow: "The Beginning",
    beginningQuote: "Tifa Fashion began in a single room above a leather workshop in Florence — three tailors, one pattern table, and a conviction that clothing should be built to be inherited, not discarded.",
    beginningBody1: "Two decades later, that same conviction shapes every decision we make — from the mills we source cloth from, to the number of pieces we allow into the world each season. We do not chase trend cycles. We build silhouettes meant to be worn for years, then passed down.",
    beginningBody2: "Today, our ateliers in Florence and Milan continue to cut, drape, and finish every garment by hand, working in numbered runs so small that no piece is ever truly mass-produced.",
    pullQuote: "“We do not design for a season. We design for the decade after.”",
    pullQuoteAttribution: "— Creative Director, Tifa Fashion",
    craftEyebrow: "Our Craft",
    craftHeading: "Three principles, unchanged since 2004.",
    craft: [
      { title: "Hand-Cut Patterns", copy: "Every pattern is drafted and cut by hand before a single stitch is sewn." },
      { title: "Traceable Fabric", copy: "Every textile is sourced from certified, ethically audited mills." },
      { title: "Numbered Editions", copy: "Each piece bears a hand-stamped number, part of a run of no more than 200." },
    ],
  },
  contactPage: {
    eyebrow: "Get in Touch",
    heading: "Request a Private Appointment",
    body: "Whether you have a question about a piece or wish to visit one of our ateliers, our client relations team responds within one business day.",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      subjectOptions: ["General Inquiry", "Private Appointment", "Press & Media", "Wholesale"],
      message: "Message",
      messagePlaceholder: "Tell us how we can help...",
      submit: "Send Message",
      thanksTitle: "Thank you for reaching out.",
      thanksBody: "A member of our client relations team will be in touch within one business day.",
    },
    boutiquesHeading: "Our Boutiques",
  },
  boutiques: [
    { city: "Milan", address: "Via Monte Napoleone 12, 20121 Milano" },
    { city: "Paris", address: "24 Rue Saint-Honoré, 75001 Paris" },
    { city: "Ho Chi Minh City", address: "Đồng Khởi, Quận 1, TP.HCM" },
  ],
};

const vi: Content = {
  nav: { collection: "Bộ Sưu Tập", story: "Câu Chuyện", contact: "Liên Hệ" },
  hero: {
    eyebrow: "Bộ Sưu Tập Thu / Đông",
    titleLine1: "Sang Trọng Vượt Thời Gian,",
    titleLine2: "Được Tái Hiện.",
    body: "Mỗi thiết kế của Tifa được tạo ra để trường tồn qua mọi mùa mốt — thủ công tỉ mỉ, số lượng giới hạn, dành cho những ai chọn sự bền vững thay vì xu hướng nhất thời.",
    cta: "Khám Phá Bộ Sưu Tập",
  },
  values: [
    { title: "Nguồn Gốc Đạo Đức", detail: "Mọi chất liệu đều được truy xuất nguồn gốc và chứng nhận thương mại công bằng." },
    { title: "Bền Vững Theo Thời Gian", detail: "Được may đo bởi các nghệ nhân bậc thầy theo kỹ thuật hàng thế kỷ." },
    { title: "Phiên Bản Giới Hạn", detail: "Mỗi bộ sưu tập chỉ sản xuất số lượng nhỏ, được đánh số riêng." },
    { title: "Thiết Kế Vượt Thời Gian", detail: "Những đường nét được tạo ra để tồn tại lâu hơn cả mùa mốt sinh ra chúng." },
  ],
  edit: {
    eyebrow: "Tuyển Chọn",
    heading: "Lựa chọn tinh tuyển từ bộ sưu tập hiện tại.",
    viewAll: "Xem toàn bộ lookbook",
  },
  storyTeaser: {
    eyebrow: "Câu Chuyện Của Chúng Tôi",
    heading: "Được xây dựng trên niềm tin rằng sự sang trọng đích thực luôn lặng lẽ.",
    body: "Tifa Fashion ra đời từ một xưởng may duy nhất tại Florence, nơi một nhóm nhỏ nghệ nhân vẫn cắt, rập và hoàn thiện từng sản phẩm bằng tay. Hai thập kỷ sau, nguyên tắc ấy vẫn không thay đổi.",
    cta: "Khám phá di sản của chúng tôi",
  },
  journalSection: {
    eyebrow: "Nhật Ký",
    heading: "Những ghi chép về nghề thủ công, thiết kế và sự trường tồn.",
  },
  journal: [
    {
      id: "craft-of-silence",
      title: "Nghệ Thuật Của Sự Lặng Lẽ: Bên Trong Xưởng May",
      excerpt: "Một xưởng may yên tĩnh tại Florence, nơi từng đường kim mũi chỉ đều được thực hiện bằng tay — và lý do điều đó quan trọng hơn bao giờ hết.",
      image: images.journal["craft-of-silence"],
    },
    {
      id: "future-of-luxury",
      title: "Sang Trọng Nghĩa Là Gì Trong Thời Đại Dư Thừa",
      excerpt: "Giám đốc sáng tạo của chúng tôi chia sẻ về sự tiết chế, tính bền vững và thiết kế cho thập kỷ tiếp theo.",
      image: images.journal["future-of-luxury"],
    },
  ],
  newsletterCta: {
    eyebrow: "Luôn Được Cập Nhật",
    heading: "Là người đầu tiên biết về sản phẩm mới và sự kiện riêng tư.",
  },
  newsletter: {
    placeholder: "Email của bạn",
    button: "Đăng Ký",
    thanks: "Cảm ơn bạn — chào mừng đến với ngôi nhà Tifa.",
  },
  footer: {
    tagline: "Những đường nét vượt thời gian, chất liệu có nguồn gốc đạo đức, và tay nghề thủ công phiên bản giới hạn dành cho người sành điệu hiện đại.",
    join: "Tham gia cùng chúng tôi",
    explore: "Khám Phá",
    follow: "Theo Dõi",
    rights: "Bảo lưu mọi quyền.",
  },
  collectionPage: {
    eyebrow: "Thu / Đông",
    heading: "Toàn Bộ Sưu Tập",
    body: "Chín thiết kế, mỗi thiết kế được sản xuất theo số lượng giới hạn và đánh số riêng. Lọc theo danh mục để khám phá những món đồ làm nên mùa mốt này.",
    all: "Tất Cả",
  },
  collections: [
    { id: "01", title: "Áo Khoác Ngà Voi", category: "Áo Khoác", aspect: "portrait", image: images.looks["01"] },
    { id: "02", title: "Đầm Lụa Dáng Suông", category: "Dạ Hội", aspect: "portrait", image: images.looks["02"] },
    { id: "03", title: "Vest Len May Đo", category: "Thời Trang Công Sở", aspect: "portrait", image: images.looks["03"] },
    { id: "04", title: "Khăn Choàng Cashmere", category: "Phụ Kiện", aspect: "square", image: images.looks["04"] },
    { id: "05", title: "Áo Khoác Trench Atelier", category: "Áo Khoác", aspect: "portrait", image: images.looks["05"] },
    { id: "06", title: "Đầm Dạ Hội Satin Xếp Ly", category: "Dạ Hội", aspect: "portrait", image: images.looks["06"] },
    { id: "07", title: "Blazer Form Cấu Trúc", category: "Thời Trang Công Sở", aspect: "portrait", image: images.looks["07"] },
    { id: "08", title: "Găng Tay Da", category: "Phụ Kiện", aspect: "square", image: images.looks["08"] },
    { id: "09", title: "Khăn Quàng Di Sản", category: "Phụ Kiện", aspect: "square", image: images.looks["09"] },
  ],
  aboutPage: {
    eyebrow: "Từ Năm 2004",
    heading: "Sang trọng, ở dạng chân thật nhất.",
    beginningEyebrow: "Khởi Đầu",
    beginningQuote: "Tifa Fashion khởi đầu từ một căn phòng nhỏ trên xưởng thuộc da tại Florence — ba người thợ may, một bàn rập, và một niềm tin rằng trang phục nên được tạo ra để lưu truyền, không phải để vứt bỏ.",
    beginningBody1: "Hai thập kỷ sau, niềm tin ấy vẫn định hình mọi quyết định của chúng tôi — từ những xưởng dệt cung cấp vải, đến số lượng sản phẩm chúng tôi cho phép ra mắt mỗi mùa. Chúng tôi không chạy theo xu hướng nhất thời. Chúng tôi tạo ra những đường nét để được mặc qua nhiều năm, rồi truyền lại cho thế hệ sau.",
    beginningBody2: "Ngày nay, các xưởng may của chúng tôi tại Florence và Milan vẫn tiếp tục cắt, rập và hoàn thiện từng sản phẩm bằng tay, với số lượng giới hạn nhỏ đến mức không sản phẩm nào thực sự được sản xuất hàng loạt.",
    pullQuote: "“Chúng tôi không thiết kế cho một mùa. Chúng tôi thiết kế cho cả thập kỷ sau đó.”",
    pullQuoteAttribution: "— Giám Đốc Sáng Tạo, Tifa Fashion",
    craftEyebrow: "Tay Nghề Của Chúng Tôi",
    craftHeading: "Ba nguyên tắc không đổi kể từ năm 2004.",
    craft: [
      { title: "Rập Cắt Thủ Công", copy: "Mỗi mẫu rập đều được phác thảo và cắt bằng tay trước khi mũi chỉ đầu tiên được may." },
      { title: "Vải Truy Xuất Được Nguồn Gốc", copy: "Mọi chất liệu đều được lấy từ các xưởng dệt được chứng nhận và kiểm toán đạo đức." },
      { title: "Phiên Bản Đánh Số", copy: "Mỗi sản phẩm mang một số đóng dấu thủ công, thuộc lô sản xuất không quá 200 chiếc." },
    ],
  },
  contactPage: {
    eyebrow: "Liên Hệ Với Chúng Tôi",
    heading: "Đặt Lịch Hẹn Riêng",
    body: "Dù bạn có thắc mắc về một sản phẩm hay muốn ghé thăm một trong các xưởng may của chúng tôi, đội ngũ chăm sóc khách hàng sẽ phản hồi trong vòng một ngày làm việc.",
    form: {
      name: "Họ Tên",
      email: "Email",
      subject: "Chủ Đề",
      subjectOptions: ["Câu Hỏi Chung", "Đặt Lịch Hẹn Riêng", "Báo Chí & Truyền Thông", "Bán Sỉ"],
      message: "Lời Nhắn",
      messagePlaceholder: "Hãy cho chúng tôi biết cách hỗ trợ bạn...",
      submit: "Gửi Lời Nhắn",
      thanksTitle: "Cảm ơn bạn đã liên hệ.",
      thanksBody: "Một thành viên trong đội ngũ chăm sóc khách hàng của chúng tôi sẽ liên hệ trong vòng một ngày làm việc.",
    },
    boutiquesHeading: "Các Cửa Hàng Của Chúng Tôi",
  },
  boutiques: [
    { city: "Milan", address: "Via Monte Napoleone 12, 20121 Milano" },
    { city: "Paris", address: "24 Rue Saint-Honoré, 75001 Paris" },
    { city: "Thành phố Hồ Chí Minh", address: "Đồng Khởi, Quận 1, TP.HCM" },
  ],
};

export const content: Record<Locale, Content> = { en, vi };
