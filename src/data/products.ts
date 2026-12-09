import {
  CosmeceuticalSubCategory,
  Product,
  ProductCategoryInfo,
} from '@/types';

export const PRODUCT_CATEGORIES: Record<string, ProductCategoryInfo> = {
  'duoc-pham': {
    slug: 'duoc-pham',
    name: 'Dược phẩm',
    englishName: 'Pharmaceuticals',
    description:
      'Những nhà sáng lập của XNK Trung ương 29 là các dược sĩ, bác sĩ trưởng thành trong một gia đình có truyền thống về Y dược. Vì vậy, ngay từ khi thành lập, XNK Trung ương 29 đã nỗ lực hướng tới tìm kiếm những giải pháp chăm sóc sức khoẻ mà tính hiệu quả luôn được xem xét để song hành với yếu tố an toàn cho cơ thể. Các nhà nghiên cứu, các dược sĩ, bác sĩ ở XNK Trung ương 29 luôn được khuyến khích tiếp cận với những tri thức và công nghệ tiên tiến nhất, đồng thời chú trọng hợp tác chuyên môn liên ngành để cùng tạo ra những sản phẩm dược phẩm đáp ứng được yêu cầu trên.',
  },
  'duoc-my-pham-va-lam-dep': {
    slug: 'duoc-my-pham-va-lam-dep',
    name: 'Dược mỹ phẩm & Làm đẹp',
    englishName: 'Cosmeceuticals & Beauty',
    description:
      'Dược mỹ phẩm (Cosmeceuticals) là sự kết hợp của Mỹ phẩm (Cosmetic) và Dược phẩm (Pharmaceutical). Tại XNK Trung ương 29, Dược mỹ phẩm được nghiên cứu dựa trên các tiêu chuẩn an toàn cho sức khoẻ như các loại dược phẩm. Mỗi sản phẩm Dược mỹ phẩm đều phải trải qua quy trình kiểm định nghiêm ngặt trong các phòng thí nghiệm, theo các tiêu chuẩn và quy định chặt chẽ của các cơ quan chức năng trước khi đến tay người tiêu dùng. Khác với Hoá mỹ phẩm, Dược mỹ phẩm không chỉ giúp làm đẹp an toàn mà còn hỗ trợ phục hồi, chăm sóc và nuôi dưỡng vẻ đẹp tự nhiên, bền vững.',
  },
  'thuc-pham-suc-khoe': {
    slug: 'thuc-pham-suc-khoe',
    name: 'Thực phẩm sức khoẻ',
    englishName: 'Nutraceuticals',
    description:
      'Khái niệm “Nutraceuticals” xuất hiện vào năm 1989 bởi Tiến sĩ người Mỹ Stephen De Felice, là sự kết hợp giữa Nutrition (Dinh dưỡng) và Pharmaceutical (Dược phẩm), dùng để chỉ những thực phẩm phát triển dựa trên cơ sở dinh dưỡng khoa học, có lợi cho sức khoẻ. Sản phẩm Nutraceuticals góp phần phòng ngừa bệnh tật, cải thiện sức khoẻ hàng ngày. Dòng sản phẩm Thực phẩm sức khoẻ của XNK Trung ương 29 phát triển theo đúng tinh thần đó. Dựa trên nền tảng kinh nghiệm lâu năm, kiến thức chuyên môn vững vàng về Y học – Dược học – Dinh dưỡng, chúng tôi nghiên cứu và tạo ra những sản phẩm dinh dưỡng khoa học giúp giữ gìn, tăng cường sức khoẻ – tiền đề cho một cuộc sống hạnh phúc.',
  },
};

export const COSMECEUTCIAL_TABS: { id: CosmeceuticalSubCategory; label: string }[] = [
  { id: 'cham-soc-co-the', label: 'Chăm sóc cơ thể' },
  { id: 'cham-soc-toc-da-dau', label: 'Chăm sóc tóc & da đầu' },
  { id: 'cham-soc-da', label: 'Chăm sóc da' },
  { id: 'cham-soc-rang-mieng', label: 'Chăm sóc răng miệng' },
  { id: 'cham-soc-ca-nhan-cho-nam', label: 'Chăm sóc cá nhân cho nam' },
  { id: 'cham-soc-tre-em', label: 'Chăm sóc trẻ em' },
];

export const PRODUCTS: Product[] = [
  // ================= DƯỢC PHẨM =================
  {
    slug: 'thuoc-ho-bo-phe-bao-thanh',
    prefix: 'Thuốc ho bổ phế',
    name: 'Bảo Thanh',
    fullTitle: 'THUỐC HO BỔ PHẾ BẢO THANH',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2024/06/1-Siro-TT-125ml-2-1.png',
    gallery: [
      '/uploads/2024/06/1-Siro-TT-125ml-1-1.png',
      '/uploads/2024/06/Siro-ho-Bo-phe-Bao-Thanh02.png',
      '/uploads/2024/06/1-Siro-TT-125ml-chai-2.png',
    ],
    shortDesc: 'Bảo Thanh bổ phế, trừ ho, hóa đờm. Khỏe phổi, giúp giảm tái phát. Tốt cho cả nhà!',
    specs: ['90ml', '125ml', '250ml'],
    featuredOnHome: true,
    tagline: 'Bảo Thanh bổ phế, trừ ho, hóa đờm. Khỏe phổi, giúp giảm tái phát. Tốt cho cả nhà!',
    formulaNote: 'Thành phần công thức thuốc: Cho 5ml (Thành phần từ dược liệu tương đương):',
    ingredientsLeft: [
      { name: 'Xuyên bối mẫu', latin: '(Bulbus Fritillariae)', amount: '0,2g' },
      { name: 'Tỳ bà diệp', latin: '(Folium Eriobotryae)', amount: '0,5g' },
      { name: 'Sa sâm', latin: '(Radix Glehniae)', amount: '0,1g' },
      { name: 'Phục linh', latin: '(Poria)', amount: '0,1g' },
      { name: 'Trần bì', latin: '(Pericarpium Citrireticulatae perenne)', amount: '0,1g' },
      { name: 'Cát cánh', latin: '(Radix Platycodi grandiflori)', amount: '0,4g' },
      { name: 'Bán hạ', latin: '(Rhizoma pinelliae)', amount: '0,1g' },
      { name: 'Ngũ vị tử', latin: '(Fructus Schisandrae chinensis)', amount: '0,05g' },
      { name: 'Qua lâu', latin: '(Seme Trichosanthis)', amount: '0,2g' },
    ],
    ingredientsRight: [
      { name: 'Viễn chí', latin: '(Radix Polygalae)', amount: '0,1g' },
      { name: 'Khổ hạnh nhân', latin: '(Semen Armeniacae amarum)', amount: '0,2g' },
      { name: 'Can khương', latin: '(Rhizoma Zingiberis)', amount: '0,1g' },
      { name: 'Mơ muối', latin: '(Fructus Armeniacae Praeparatus)', amount: '0,5g' },
      { name: 'Mạch môn', latin: '(Radix Ophiopogonis japonici)', amount: '0,1g' },
      { name: 'Thiên môn đông', latin: '(Radix Asparagi cochinchinensis)', amount: '0,05g' },
      { name: 'Cam thảo', latin: '(Radix et Rhizoma Glycyrrhizae)', amount: '0,1g' },
      { name: 'Tinh dầu bạc hà', latin: '(Aetheroleum menthae arvensis)', amount: '1,1mg' },
      { name: 'Mật ong', latin: '(Mel)', amount: '1,0g' },
    ],
    herbGallery: [
      { name: 'Xuyên Bối Mẫu', image: '/uploads/2024/06/Xuyen-Boi-Mau-150x150.png', fullImage: '/uploads/2024/06/Xuyen-Boi-Mau.png' },
      { name: 'Tỳ Bà Diệp', image: '/uploads/2024/06/Ty-Ba-Diep-150x150.png', fullImage: '/uploads/2024/06/Ty-Ba-Diep.png' },
      { name: 'Sa Sâm', image: '/uploads/2024/06/Sa-Sam-100-150x150.jpg', fullImage: '/uploads/2024/06/Sa-Sam-100.jpg' },
      { name: 'Phục Linh', image: '/uploads/2024/06/Phuc-Linh-100-150x150.jpg', fullImage: '/uploads/2024/06/Phuc-Linh-100.jpg' },
      { name: 'Trần Bì', image: '/uploads/2024/06/Tran-Bi-150x150.png', fullImage: '/uploads/2024/06/Tran-Bi.png' },
      { name: 'Cát Cánh', image: '/uploads/2024/06/Cat-Canh-150x150.png', fullImage: '/uploads/2024/06/Cat-Canh.png' },
    ],
    sections: [
      {
        heading: 'Công dụng - Chỉ định',
        paragraphs: ['Bổ phế, trừ ho, hóa đờm. Dùng điều trị trong các trường hợp:'],
        bullets: [
          'Ho mãn tính, ho dai dẳng lâu ngày không khỏi, ho tái đi tái lại do dị ứng thời tiết.',
          'Ho do cảm lạnh, nhiễm lạnh, ho gió, ho khan, ho có đờm.',
          'Hỗ trợ điều trị viêm phế quản, viêm họng; đau rát họng, khản tiếng.',
        ],
      },
      {
        heading: 'Liều dùng - Cách dùng',
        paragraphs: ['Ngày uống 3 lần. Có thể pha với một chút nước ấm để dễ uống và tăng hiệu quả:'],
        bullets: [
          'Trẻ em từ 30 tháng tuổi đến 3 tuổi: Mỗi lần 5ml (1 thìa cà phê).',
          'Trẻ em trên 3 tuổi: Mỗi lần 10ml (2 thìa cà phê).',
          'Người lớn: Mỗi lần 15ml (1 thìa canh).',
        ],
      },
      {
        heading: 'Quy cách đóng gói & Bảo quản',
        paragraphs: [
          'Hộp 1 chai 90ml, 125ml hoặc 250ml siro thuốc kèm cốc đong.',
          'Bảo quản nơi khô ráo, nhiệt độ không quá 30°C, tránh ánh sáng trực tiếp. Đọc kỹ hướng dẫn sử dụng trước khi dùng.',
        ],
      },
    ],
  },
  {
    slug: 'thuoc-ho-bo-phe-bao-thanh-ns',
    prefix: 'Thuốc ho bổ phế',
    name: 'Bảo Thanh NS',
    fullTitle: 'THUỐC HO BỔ PHẾ BẢO THANH NS (KHÔNG ĐƯỜNG)',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2024/06/Thuoc-ho-bo-phe-Bao-Thanh-NS-125ml-goc.png',
    shortDesc: 'Bảo Thanh bổ phế, trừ ho, hóa đờm. Khỏe phổi, giúp giảm tái phát. Thích hợp cho người kiêng đường!',
    specs: ['Chai 125ml'],
    featuredOnHome: true,
    tagline: 'Phiên bản không đường kính (No Sugar) thích hợp cho người tiểu đường, ăn kiêng, béo phì.',
    sections: [
      {
        heading: 'Đặc điểm nổi bật',
        paragraphs: [
          'Kế thừa trọn vẹn bài thuốc Đông y cổ phương Xuyên bối tỳ bà cao kết hợp Ô mai, Vỏ quýt, Mật ong nhưng được bào chế với công thức không chứa đường kính (sucrose), an toàn cho người kiêng đường, người mắc bệnh tiểu đường hoặc có nguy cơ tăng đường huyết.',
        ],
      },
      {
        heading: 'Chỉ định & Cách dùng',
        paragraphs: [
          'Bổ phế, trừ ho, hóa đờm; dùng cho người bị ho gió, ho khan, ho có đờm, ho do cảm lạnh hoặc dị ứng thời tiết, đau rát họng, khản tiếng.',
          'Người lớn: Ngày uống 3 lần, mỗi lần 15ml. Trẻ em trên 3 tuổi: Ngày uống 3 lần, mỗi lần 10ml.',
        ],
      },
    ],
  },
  {
    slug: 'viem-hong-gia-linh',
    prefix: 'Thuốc Viêm Họng',
    name: 'Gia Linh',
    fullTitle: 'THUỐC VIÊM HỌNG GIA LINH',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2025/02/Thiet-ke-chua-co-ten-13.png',
    shortDesc:
      'Thuốc Viêm Họng Gia Linh dạng viên ngậm thảo dược dùng điều trị viêm họng, đau rát họng, khô cổ, khản tiếng do thời tiết thay đổi, cảm cúm.',
    specs: ['Hộp 2 vỉ x 8 viên'],
    sections: [
      {
        heading: 'Công dụng - Chỉ định',
        paragraphs: [
          'Thuốc Viêm Họng Gia Linh dạng viên ngậm thảo dược giúp thanh nhiệt, tiêu viêm, làm dịu niêm mạc họng, điều trị viêm họng, đau rát họng, khô cổ, khản tiếng do thay đổi thời tiết hoặc phát âm nhiều.',
        ],
      },
    ],
  },
  {
    slug: 'thuoc-duong-huyet-an-nao-gia-linh',
    prefix: 'Thuốc Dưỡng Huyết An Não',
    name: 'Gia Linh',
    fullTitle: 'THUỐC DƯỠNG HUYẾT AN NÃO GIA LINH',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2025/05/Hop-800x800-1.png',
    shortDesc:
      'Thuốc y học cổ truyền dùng điều trị các chứng đau đầu, mất ngủ, hoa mắt, chóng mặt, buồn bực, ngủ hay mơ không sâu giấc do huyết hư can vượng.',
    specs: ['Hộp 9 gói x 4g'],
    sections: [
      {
        heading: 'Công dụng - Chỉ định',
        paragraphs: [
          'Dưỡng huyết, bình can, an thần. Dùng điều trị các chứng đau đầu, mất ngủ, hoa mắt, chóng mặt, ngủ không sâu giấc do huyết hư can vượng.',
        ],
      },
    ],
  },
  {
    slug: 'vien-ngam-ho-bo-phe-bao-thanh',
    prefix: 'Viên ngậm ho bổ phế',
    name: 'Bảo Thanh',
    fullTitle: 'VIÊN NGẬM HO BỔ PHẾ BẢO THANH',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2024/06/Hop-20-vien-ngam-TT-moi-250x250-1.png',
    shortDesc: 'Bảo Thanh bổ phế, trừ ho, hóa đờm. Khỏe phổi, giúp giảm tái phát. Dạng viên ngậm tiện lợi!',
    specs: ['Hộp 4 vỉ x 5v', 'Hộp 20 vỉ x 5v'],
    sections: [
      {
        heading: 'Công dụng',
        paragraphs: [
          'Dạng viên ngậm lozenge tiện dụng mọi lúc mọi nơi, giúp bổ phế, trừ ho, hóa đờm, làm ấm và dịu họng nhanh chóng.',
        ],
      },
    ],
  },
  {
    slug: 'vien-ngam-ho-bo-phe-bao-thanh-ns',
    prefix: 'Viên ngậm ho bổ phế',
    name: 'Bảo Thanh NS',
    fullTitle: 'VIÊN NGẬM HO BỔ PHẾ BẢO THANH NS (KHÔNG ĐƯỜNG)',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2024/06/1-Vien-ngam-NS-20-vien.png',
    shortDesc: 'Bảo Thanh bổ phế, trừ ho, hóa đờm. Khỏe phổi, giúp giảm tái phát. Thích hợp cho người kiêng đường.',
    specs: ['Hộp 4 vỉ x 5v', 'Hộp 20 vỉ x 5v'],
    sections: [
      {
        heading: 'Công dụng',
        paragraphs: [
          'Viên ngậm ho bổ phế Bảo Thanh NS sử dụng đường Isomalt chiết xuất từ củ cải đường tự nhiên, không gây sâu răng, phù hợp với người ăn kiêng, tiểu đường.',
        ],
      },
    ],
  },
  {
    slug: 'vien-ngam-ngoc-hau',
    prefix: 'Viên ngậm',
    name: 'Ngọc Hầu',
    fullTitle: 'VIÊN NGẬM NGỌC HẦU',
    category: 'duoc-pham',
    categoryName: 'Dược phẩm',
    image: '/uploads/2024/06/Vien-ngam-Ngoc-hau-20v.png',
    shortDesc: 'Kháng khuẩn, tiêu viêm, thanh nhiệt hóa đờm, giảm đau rát họng hiệu quả.',
    specs: ['Hộp 20 viên'],
    featuredOnHome: true,
    sections: [
      {
        heading: 'Công dụng',
        paragraphs: ['Kháng khuẩn, tiêu viêm, thanh nhiệt hóa đờm, làm dịu nhanh các cơn đau rát họng, viêm thanh quản.'],
      },
    ],
  },

  // ================= DƯỢC MỸ PHẨM & LÀM ĐẸP =================
  {
    slug: 'da-huong-thoang-sach',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương thoáng sạch',
    fullTitle: 'DUNG DỊCH VỆ SINH PHỤ NỮ DẠ HƯƠNG THOÁNG SẠCH',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/12/hinh-anh-san-pham_4.png',
    shortDesc:
      'Với các chiết xuất từ thiên nhiên, acid lactic, vitamin, tăng cường chiết xuất hạt Trà xanh giúp khử mùi, ngừa viêm ngứa.',
    specs: ['Chai 100ml'],
    featuredOnHome: true,
    sections: [
      {
        heading: 'Thành phần & Công dụng',
        paragraphs: [
          'Kết hợp chiết xuất thảo dược thiên nhiên, Acid Lactic, Vitamin cùng chiết xuất hạt Trà xanh giúp làm sạch nhẹ nhàng, khử mùi hôi khó chịu, ngăn ngừa tác nhân gây viêm nhiễm nấm ngứa, mang lại cảm giác thoáng sạch suốt 24 giờ.',
        ],
      },
    ],
  },
  {
    slug: 'da-huong-mem-min',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương mềm mịn',
    fullTitle: 'DUNG DỊCH VỆ SINH PHỤ NỮ DẠ HƯƠNG MỀM MỊN',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/12/hinh-anh-san-pham_3-min.png',
    shortDesc:
      'Với các chiết xuất từ thiên nhiên, acid lactic, vitamin, tăng cường Chiết xuất Cúc La Mã & Pro Vitamin B5 giúp dưỡng da mềm mịn.',
    specs: ['Chai 100ml'],
    featuredOnHome: true,
    sections: [
      {
        heading: 'Thành phần & Công dụng',
        paragraphs: [
          'Tăng cường thành phần dưỡng ẩm chuyên sâu từ Chiết xuất Cúc La Mã và Pro-Vitamin B5 giúp dưỡng da mềm mịn, duy trì độ ẩm và độ pH sinh lý tự nhiên.',
        ],
      },
    ],
  },
  {
    slug: 'da-huong-cham-soc-toan-dien',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương Chăm sóc toàn diện',
    fullTitle: 'DUNG DỊCH VỆ SINH PHỤ NỮ DẠ HƯƠNG CHĂM SÓC TOÀN DIỆN',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/12/hinh-anh-san-pham_1.png',
    shortDesc:
      'Với các chiết xuất từ thiên nhiên (Lô Hội, Bách lý hương...), acid lactic và các vitamin giúp chăm sóc toàn diện mỗi ngày.',
    specs: ['Chai 100ml'],
    featuredOnHome: true,
    sections: [
      {
        heading: 'Công dụng',
        paragraphs: [
          'Công thức cân bằng từ Muối tinh khiết, Lô hội, Bách lý hương, Bạc hà, Acid Lactic và Vitamin E giúp làm sạch dịu nhẹ, bảo vệ và chăm sóc vùng kín khỏe mạnh toàn diện mỗi ngày.',
        ],
      },
    ],
  },
  {
    slug: 'da-huong-diu-nhe',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương Dịu nhẹ',
    fullTitle: 'DUNG DỊCH VỆ SINH PHỤ NỮ DẠ HƯƠNG DỊU NHẸ',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/12/hinh-anh-san-pham_2-min-1.png',
    shortDesc:
      'Tăng cường các thành phần chăm sóc cho làn da nhạy cảm (Chiết xuất Lavender, tinh chất từ rễ Cam Thảo). Phù hợp cho làn da nhạy cảm.',
    specs: ['Chai 100ml'],
    featuredOnHome: true,
    sections: [
      {
        heading: 'Công dụng',
        paragraphs: [
          'Chứa chiết xuất Hoa Oải Hương (Lavender) và tinh chất rễ Cam Thảo làm dịu kích ứng, đặc biệt êm dịu và an toàn cho làn da nhạy cảm, phụ nữ mang thai và sau sinh.',
        ],
      },
    ],
  },
  {
    slug: 'da-huong-daily-fresh-moisture',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương Daily Fresh Moisture',
    fullTitle: 'DẠ HƯƠNG DAILY FRESH MOISTURE',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2024/06/Da-Huong-Daily-Fresh-Moisture-1.png',
    shortDesc:
      'Bổ sung Dưỡng chất lợi khuẩn Prebiotic (Bioecolia) cùng Cúc La Mã, Collagen, Vitamin E giúp giữ da mềm mịn.',
    specs: ['Chai 100ml', 'Chai 150ml'],
    featuredOnHome: true,
  },
  {
    slug: 'da-huong-daily-fresh-diu-nhe',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương Daily Fresh Dịu nhẹ',
    fullTitle: 'DẠ HƯƠNG DAILY FRESH DỊU NHẸ',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2024/06/Da-Huong-Daily-Fresh-Diu-nhe-1.png',
    shortDesc:
      'Bổ sung Dưỡng chất lợi khuẩn Prebiotic (Bioecolia) cùng Chiết xuất Bách lý hương, rễ Cam thảo & Provitamin B5.',
    specs: ['Chai 100ml', 'Chai 150ml'],
    featuredOnHome: true,
  },
  {
    slug: 'da-huong-daily-fresh-total-care',
    prefix: 'Dung dịch vệ sinh phụ nữ',
    name: 'Dạ Hương Daily Fresh Total Care',
    fullTitle: 'DẠ HƯƠNG DAILY FRESH TOTAL CARE',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2024/11/Da-Huong-Daily-Fresh-Total-care.png',
    shortDesc:
      'Bổ sung dưỡng chất lợi khuẩn (Bioecolia) cùng Chiết xuất Lô hội, Trầu không, Nhũ hương giúp chăm sóc toàn diện.',
    specs: ['Chai 100ml'],
    featuredOnHome: true,
  },
  {
    slug: 'sua-tam-duoc-lieu-nguyen-xuan-duong-am',
    prefix: 'Sữa tắm dược liệu',
    name: 'Nguyên Xuân Dưỡng ẩm',
    fullTitle: 'SỮA TẮM DƯỢC LIỆU NGUYÊN XUÂN DƯỠNG ẨM',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/10/Sua-tam-Nguyen-Xuan-Duong-am.png',
    shortDesc:
      'Kết hợp dược liệu cổ truyền phương Đông như Lô Hội, Trà Xanh, Kim Ngân, Khổ Qua, Sài Đất, Vitamin E giúp làm sạch nhẹ nhàng, dưỡng ẩm mềm mại.',
    specs: ['370g'],
  },
  {
    slug: 'sua-tam-duoc-lieu-nguyen-xuan-duong-sang-da',
    prefix: 'Sữa tắm dược liệu',
    name: 'Nguyên Xuân Dưỡng sáng da',
    fullTitle: 'SỮA TẮM DƯỢC LIỆU NGUYÊN XUÂN DƯỠNG SÁNG DA',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-co-the',
    image: '/uploads/2025/10/Sua-tam-Nguyen-Xuan-Duong-sang-da.png',
    shortDesc:
      'Chiết xuất Đương Quy, Kim Ngân, Vitamin E, Provitamin B5, Vitamin B3 giúp dưỡng ẩm, góp phần hạn chế mẩn ngứa, mang lại làn da trắng hồng mịn màng.',
    specs: ['370g'],
  },
  {
    slug: 'dau-xa-duoc-lieu-nguyen-xuan',
    prefix: 'Dầu xả dược liệu',
    name: 'Nguyên Xuân',
    fullTitle: 'DẦU XẢ DƯỢC LIỆU NGUYÊN XUÂN',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-toc-da-dau',
    image: '/uploads/2024/06/NX1806_Web_DT_Xa_380x380-24.png',
    shortDesc:
      'Sự kết hợp từ dược liệu cổ truyền và tinh chất sữa gạo giúp dưỡng tóc và phục hồi tóc chuyên sâu, cho mái tóc mềm mượt, bóng khỏe.',
    specs: ['150ml', '250ml'],
    featuredOnHome: true,
  },
  {
    slug: 'sua-rua-mat-sang-da-ngoc-thao',
    prefix: 'Sữa rửa mặt sáng da',
    name: 'Ngọc Thảo',
    fullTitle: 'SỮA RỬA MẶT SÁNG DA NGỌC THẢO',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-da',
    image: '/uploads/2026/10/Sua-rua-mat-sang-da-Ngoc-Thao.png',
    shortDesc:
      'Làm sạch sâu bụi bẩn, bã nhờn dịu nhẹ với chiết xuất thảo dược Á Đông, dưỡng da sáng mịn và giữ ẩm tự nhiên.',
    specs: ['Tuýp 100g'],
  },
  {
    slug: 'serum-duong-sang-da-ngoc-thao',
    prefix: 'Serum dưỡng sáng da',
    name: 'Ngọc Thảo',
    fullTitle: 'SERUM DƯỠNG SÁNG DA NGỌC THẢO',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-da',
    image: '/uploads/2026/10/Serum-duong-sang-da-ngoc-thao-1.png',
    shortDesc:
      'Tinh chất thảo dược thẩm thấu nhanh giúp dưỡng sáng đều màu da, mờ thâm sạm và tăng cường độ đàn hồi cho làn da.',
    specs: ['Chai 30ml'],
  },
  {
    slug: 'kem-duong-sang-da-ngoc-thao',
    prefix: 'Kem dưỡng sáng da',
    name: 'Ngọc Thảo',
    fullTitle: 'KEM DƯỠNG SÁNG DA NGỌC THẢO',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-da',
    image: '/uploads/2026/10/Kem-duong-sang-da-Ngoc-Thao.png',
    shortDesc:
      'Nuôi dưỡng và khóa ẩm chuyên sâu từ tinh hoa dược liệu phương Đông, cho làn da rạng rỡ, ẩm mượt và tươi trẻ.',
    specs: ['Hũ 50g'],
  },
  {
    slug: 'kem-danh-rang-duoc-lieu-ngoc-chau-truyen-thong',
    prefix: 'Kem đánh răng dược liệu',
    name: 'Ngọc Châu truyền thống',
    fullTitle: 'KEM ĐÁNH RĂNG DƯỢC LIỆU NGỌC CHÂU TRUYỀN THỐNG',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2024/06/KDR-Ngoc-Chau-truyen-thong.png',
    shortDesc:
      'Làm sạch, ngừa sâu răng, giúp bảo vệ lợi, chắc chân răng, góp phần hạn chế ê buốt răng, viêm lợi, tụt lợi, chảy máu chân răng, nhiệt miệng.',
    specs: ['100g', '125g', '170g'],
    featuredOnHome: true,
  },
  {
    slug: 'kem-danh-rang-duoc-lieu-ngoc-chau-chuyen-gia',
    prefix: 'Kem đánh răng dược liệu',
    name: 'Ngọc Châu chuyên gia',
    fullTitle: 'KEM ĐÁNH RĂNG DƯỢC LIỆU NGỌC CHÂU CHUYÊN GIA',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2024/06/KDR-Ngoc-Chau-chuyen-gia.png',
    shortDesc:
      'Công thức chuyên biệt từ hạt trà xanh, cam thảo, cúc la mã không chỉ làm sạch mà còn góp phần hạn chế chảy máu chân răng, viêm lợi, nhiệt miệng.',
    specs: ['Tuýp 100g'],
    featuredOnHome: true,
  },
  {
    slug: 'kem-danh-rang-duoc-lieu-ngoc-chau-trang-sang',
    prefix: 'Kem đánh răng dược liệu',
    name: 'Ngọc Châu trắng sáng',
    fullTitle: 'KEM ĐÁNH RĂNG DƯỢC LIỆU NGỌC CHÂU TRẮNG SÁNG',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2024/06/KDR-Ngoc-Chau-trang-sang.png',
    shortDesc:
      'Bổ sung tăng cường bột xơ từ vỏ quả cau, giúp răng trắng sáng an toàn, chắc khỏe tự nhiên, bảo vệ lợi và chắc chân răng.',
    specs: ['100g', '170g'],
    featuredOnHome: true,
  },
  {
    slug: 'kem-danh-rang-duoc-lieu-ngoc-chau-ngoc-trai',
    prefix: 'Kem đánh răng dược liệu',
    name: 'Ngọc Châu Ngọc Trai',
    fullTitle: 'KEM ĐÁNH RĂNG DƯỢC LIỆU NGỌC CHÂU NGỌC TRAI',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2026/01/Anh-sp-1_Tuyp-hop-250c250.png',
    shortDesc:
      'Kết hợp tinh chất Ngọc Trai tự nhiên cùng thảo dược truyền thống giúp làm sáng bóng men răng nhẹ nhàng và nuôi dưỡng nướu khỏe mạnh.',
    specs: ['Tuýp 100g'],
  },
  {
    slug: 'ban-chai-danh-rang-ngoc-chau-than-hoat-tinh',
    prefix: 'Bàn chải đánh răng',
    name: 'Ngọc Châu than hoạt tính',
    fullTitle: 'BÀN CHẢI ĐÁNH RĂNG NGỌC CHÂU THAN HOẠT TÍNH',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2025/04/Anh-Hop_BC_khong-nen-THT250x250.png',
    shortDesc:
      'Lông chải siêu mảnh phủ than hoạt tính kháng khuẩn, len lỏi làm sạch kẽ răng mà vẫn êm dịu cho nướu lợi.',
    specs: ['1 chiếc / hộp'],
  },
  {
    slug: 'ban-chai-danh-rang-ngoc-chau-xoan-kep',
    prefix: 'Bàn chải đánh răng',
    name: 'Ngọc Châu xoắn kép',
    fullTitle: 'BÀN CHẢI ĐÁNH RĂNG NGỌC CHÂU XOẮN KÉP',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-rang-mieng',
    image: '/uploads/2025/04/Anh-Hop_BC_khong-nen-XK-250x250-1.png',
    shortDesc:
      'Thiết kế sợi lông xoắn kép đàn hồi cao giúp tăng khả năng chải sạch mảng bám gấp 2 lần và bảo vệ nướu.',
    specs: ['1 chiếc / hộp'],
  },
  {
    slug: 'dau-goi-duoc-lieu-nguyen-vuong',
    prefix: 'Chăm sóc nam giới',
    name: 'Dầu gội dược liệu Nguyên Vương',
    fullTitle: 'DẦU GỘI DƯỢC LIỆU NGUYÊN VƯƠNG LỊCH LÃM',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-ca-nhan-cho-nam',
    image: '/uploads/2024/06/NX1806_Web_DT_Xa_380x380-24.png',
    shortDesc:
      'Kết hợp dược liệu cổ truyền phương Đông và thảo mộc phương Tây chuyên biệt cho da đầu nam giới, sạch gàu hết ngứa, hương thơm nam tính lịch lãm.',
    specs: ['180ml', '250ml'],
  },
  {
    slug: 'kem-danh-rang-duoc-lieu-ngoc-chau-tre-em',
    prefix: 'Chăm sóc răng miệng bé',
    name: 'Kem đánh răng Ngọc Châu Trẻ Em',
    fullTitle: 'KEM ĐÁNH RĂNG DƯỢC LIỆU NGỌC CHÂU TRẺ EM',
    category: 'duoc-my-pham-va-lam-dep',
    categoryName: 'Dược mỹ phẩm & Làm đẹp',
    subCategory: 'cham-soc-tre-em',
    image: '/uploads/2024/06/KDR-Ngoc-Chau-truyen-thong.png',
    shortDesc:
      'Công thức chiết xuất dược liệu thiên nhiên lành tính, an toàn nếu trẻ lỡ nuốt, giúp ngừa sâu răng sữa và làm dịu nướu cho bé.',
    specs: ['Tuýp 50g'],
  },

  // ================= THỰC PHẨM SỨC KHỎE =================
  {
    slug: 'duong-nhat-bao-cham-soc-toan-dien',
    prefix: 'Thực phẩm bổ sung',
    name: 'Dưỡng Nhật Bảo - Chăm sóc toàn diện',
    fullTitle: 'THỰC PHẨM BỔ SUNG DƯỠNG NHẬT BẢO - CHĂM SÓC TOÀN DIỆN',
    category: 'thuc-pham-suc-khoe',
    categoryName: 'Thực phẩm sức khoẻ',
    image: '/uploads/2025/12/Mockup_DNB-can-250x250px.png',
    shortDesc:
      'Dưỡng Nhật Bảo - Chăm sóc toàn diện là giải pháp dinh dưỡng cân đối, đầy đủ, lành mạnh mang lại 9 Hỗ trợ cho sức khỏe tổng thể người trung niên và cao tuổi.',
    specs: ['Túi 65g', 'Lon 400g', 'Lon 900g'],
    sections: [
      {
        heading: 'Công dụng dinh dưỡng khoa học',
        paragraphs: [
          'Cung cấp hệ dưỡng chất cân đối với đạm thực vật dễ hấp thu, hệ vitamin và khoáng chất thiết yếu giúp tăng cường đề kháng, hỗ trợ tim mạch, xương khớp, tiêu hóa và giấc ngủ cho người trung niên, cao tuổi.',
        ],
      },
    ],
  },
  {
    slug: 'tra-mat-gan-giai-doc-gan-bao-bao',
    prefix: 'Thực phẩm bảo vệ sức khỏe',
    name: 'Trà mát gan giải độc gan Bảo Bảo (Trà túi lọc)',
    fullTitle: 'THỰC PHẨM BẢO VỆ SỨC KHỎE TRÀ MÁT GAN GIẢI ĐỘC GAN BẢO BẢO (TÚI LỌC)',
    category: 'thuc-pham-suc-khoe',
    categoryName: 'Thực phẩm sức khoẻ',
    image: '/uploads/2024/06/Bao-Bao-tra-tui-loc.png',
    shortDesc:
      'Giúp thanh nhiệt, mát gan, giải độc gan. Hỗ trợ tăng cường chức năng gan trong các trường hợp viêm gan, xơ gan, gan nhiễm mỡ.',
    specs: ['4 quy cách'],
  },
  {
    slug: 'tra-mat-gan-giai-doc-bao-bao',
    prefix: 'Thực phẩm bảo vệ sức khỏe',
    name: 'Trà mát gan giải độc Bảo Bảo (Trà hoà tan)',
    fullTitle: 'THỰC PHẨM BẢO VỆ SỨC KHỎE TRÀ MÁT GAN GIẢI ĐỘC BẢO BẢO (HOÀ TAN)',
    category: 'thuc-pham-suc-khoe',
    categoryName: 'Thực phẩm sức khoẻ',
    image: '/uploads/2024/06/Bao-Bao-tra-tan.png',
    shortDesc:
      'Giúp thanh nhiệt, mát gan, giải độc gan. Hỗ trợ tăng cường chức năng gan trong các trường hợp viêm gan, xơ gan, gan nhiễm mỡ, uống nhiều rượu bia.',
    specs: ['3 quy cách'],
  },
  {
    slug: 'vien-ngam-duong-hong-vi-ngan',
    prefix: 'Thực phẩm bảo vệ sức khỏe',
    name: 'Viên ngậm dưỡng họng Vĩ Ngân',
    fullTitle: 'THỰC PHẨM BẢO VỆ SỨC KHỎE VIÊN NGẬM DƯỠNG HỌNG VĨ NGÂN',
    category: 'thuc-pham-suc-khoe',
    categoryName: 'Thực phẩm sức khoẻ',
    image: '/uploads/2024/06/Vien-ngam-duong-hong-Vi-Ngan-1.png',
    shortDesc:
      'Giúp dưỡng họng. Hỗ trợ giảm triệu chứng viêm họng, đau họng, ngứa rát, khô cổ họng. Làm dịu họng.',
    specs: ['Hộp 2 vỉ x 5v', 'Hộp 20 vỉ x 5v'],
  },
];

export function getProductsByCategory(cat: string): Product[] {
  return PRODUCTS.filter((p) => p.category === cat);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedHomeProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featuredOnHome);
}
