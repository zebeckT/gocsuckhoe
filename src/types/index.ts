export interface NavItem {
  label: string;
  href: string;
  strong?: boolean;
  children?: NavItem[];
}

export interface HeroSlide {
  id: string;
  pcImage: string;
  mobileImage: string;
  href?: string;
  external?: boolean;
  alt: string;
}

export interface IngredientItem {
  name: string;
  latin?: string;
  amount: string;
}

export interface HerbGalleryItem {
  name: string;
  image: string;
  fullImage?: string;
}

export type ProductMainCategory =
  | 'duoc-pham'
  | 'duoc-my-pham-va-lam-dep'
  | 'thuc-pham-suc-khoe';

export type CosmeceuticalSubCategory =
  | 'cham-soc-co-the'
  | 'cham-soc-toc-da-dau'
  | 'cham-soc-da'
  | 'cham-soc-rang-mieng'
  | 'cham-soc-ca-nhan-cho-nam'
  | 'cham-soc-tre-em';

export interface Product {
  slug: string;
  prefix: string;
  name: string;
  fullTitle: string;
  category: ProductMainCategory;
  categoryName: string;
  subCategory?: CosmeceuticalSubCategory;
  image: string;
  gallery?: string[];
  shortDesc: string;
  specs: string[];
  tagline?: string;
  formulaNote?: string;
  ingredientsLeft?: IngredientItem[];
  ingredientsRight?: IngredientItem[];
  herbGallery?: HerbGalleryItem[];
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  externalWebsite?: string;
  featuredOnHome?: boolean;
}

export interface ProductCategoryInfo {
  slug: ProductMainCategory;
  name: string;
  englishName: string;
  description: string;
}

export type MediaCategorySlug =
  | 'tin-tuc-su-kien'
  | 'chien-dich-quang-cao'
  | 'thu-vien'
  | 'goc-suc-khoe';

export interface MediaPost {
  slug: string;
  title: string;
  date: string;
  category: MediaCategorySlug;
  categoryName: string;
  thumbnail?: string;
  excerpt: string;
  content: string[];
  images?: string[];
  videoId?: string;
  featuredOnHome?: boolean;
  isSustainabilityActivity?: boolean;
}

export interface TimelineMilestone {
  year: string;
  displayYear: string;
  image: string;
  paragraphs: string[];
}

export interface AwardCard {
  title: string;
  image: string;
  fullImage: string;
}

export interface AwardSlideGroup {
  years: string[];
  awards: AwardCard[];
}

export interface JobPosting {
  slug: string;
  title: string;
  location: string;
  department: string;
  quantity: string;
  deadline: string;
  salary: string;
  isOpen: boolean;
  description: string[];
  requirements: string[];
  workTime: string;
  workAddress: string;
  contactEmail: string;
}

export interface OfficeLocation {
  title: string;
  companyName?: string;
  address: string;
  phone: string;
  fax: string;
  hotline?: string;
}
