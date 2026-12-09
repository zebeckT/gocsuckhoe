import { MediaCategorySlug, MediaPost } from '@/types';

export const MEDIA_CATEGORIES: Record<MediaCategorySlug, { slug: MediaCategorySlug; title: string }> = {
  'tin-tuc-su-kien': { slug: 'tin-tuc-su-kien', title: 'Tin tức - Sự kiện' },
  'chien-dich-quang-cao': { slug: 'chien-dich-quang-cao', title: 'Chiến dịch quảng cáo' },
  'thu-vien': { slug: 'thu-vien', title: 'Thư viện' },
  'goc-suc-khoe': { slug: 'goc-suc-khoe', title: 'Góc Sức Khỏe' },
};

export const MEDIA_POSTS: MediaPost[] = [
  {
    slug: 'triet-ly-can-bang-tu-dong-y-den-kinh-doanh-ben-vung',
    title: 'TRIẾT LÝ CÂN BẰNG TỪ ĐÔNG Y ĐẾN KINH DOANH BỀN VỮNG',
    date: '16 Tháng 10, 2026',
    category: 'tin-tuc-su-kien',
    categoryName: 'Tin tức - Sự kiện',
    thumbnail: '/uploads/2026/10/750-350-max-1.jpg',
    excerpt:
      'Trong Đông y, con người khỏe mạnh khi cơ thể giữ được sự hài hòa giữa âm và dương, khí và huyết, tạng và phủ, vận động và nghỉ ngơi, ăn uống và chuyển hóa.',
    featuredOnHome: true,
    content: [
      'Trong Đông y, con người khỏe mạnh khi cơ thể giữ được sự hài hòa giữa âm và dương, khí và huyết, tạng và phủ, vận động và nghỉ ngơi. Triết lý cân bằng ấy cũng chính là kim chỉ nam trong quản trị và phát triển bền vững tại XNK Trung ương 29 suốt 1/4 thế kỷ qua.',
      'Doanh nghiệp không chạy theo tăng trưởng nóng mà đặt sự hài hòa giữa lợi ích người tiêu dùng, đời sống cán bộ nhân viên, sự tin cậy của đối tác và trách nhiệm bảo vệ môi trường, cộng đồng lên hàng đầu.',
    ],
  },
  {
    slug: 'le-ky-ket-bien-ban-hop-tac-ghi-nho-giua-duoc-pham-hoa-linh-va-benh-vien-dai-hoc-y-ha-noi',
    title: 'LỄ KÝ KẾT BIÊN BẢN HỢP TÁC GHI NHỚ GIỮA XNK TRUNG ƯƠNG 29 VÀ BỆNH VIỆN ĐẠI HỌC Y HÀ NỘI',
    date: '18 Tháng 02, 2025',
    category: 'tin-tuc-su-kien',
    categoryName: 'Tin tức - Sự kiện',
    thumbnail: '/uploads/2025/02/MG_7791-scaled.jpg',
    excerpt:
      'Sự kiện đánh dấu bước tiến quan trọng trong hợp tác nghiên cứu khoa học, thử nghiệm lâm sàng và triển khai các chương trình chăm sóc sức khỏe cộng đồng giữa XNK Trung ương 29 và Bệnh viện Đại học Y Hà Nội.',
    isSustainabilityActivity: true,
    content: [
      'XNK Trung ương 29 và Bệnh viện Đại học Y Hà Nội chính thức ký kết Biên bản ghi nhớ hợp tác toàn diện trong công tác nghiên cứu chuyên môn, đào tạo y khoa và hoạt động thiện nguyện khám chữa bệnh cho cộng đồng.',
    ],
  },
  {
    slug: 'duoc-pham-hoa-linh-dong-hanh-cung-quy-tam-long-viet-tai-lang-nu',
    title: 'XNK TRUNG ƯƠNG 29 ĐỒNG HÀNH CÙNG QUỸ TẤM LÒNG VIỆT ĐÓN TẾT NGUYÊN ĐÁN CÙNG NGƯỜI DÂN LÀNG NỦ TÁI THIẾT CUỘC SỐNG MỚI',
    date: '22 Tháng 01, 2025',
    category: 'tin-tuc-su-kien',
    categoryName: 'Tin tức - Sự kiện',
    thumbnail: '/uploads/2025/01/LN-15.jpg',
    excerpt:
      'Những phần quà thiết thực và tủ thuốc gia đình từ XNK Trung ương 29 đã được trao tận tay bà con khu tái định cư Làng Nủ, tiếp thêm hơi ấm mùa xuân mới.',
    isSustainabilityActivity: true,
    content: [
      'Đồng hành cùng Quỹ Tấm Lòng Việt - Đài Truyền hình Việt Nam, đoàn công tác XNK Trung ương 29 đã trực tiếp trao tặng các phần quà Tết và bộ sản phẩm chăm sóc sức khỏe cho các hộ gia đình tại khu tái định cư Làng Nủ (Bảo Yên, Lào Cai).',
    ],
  },

  // ================= CHIẾN DỊCH QUẢNG CÁO =================
  {
    slug: 'chien-dich-hen-uoc-thanh-xuan-nguyen-xuan',
    title: 'CHIẾN DỊCH “HẸN ƯỚC THANH XUÂN” – DẦU GỘI DƯỢC LIỆU NGUYÊN XUÂN TÔN VINH VẺ ĐẸP MÁI TÓC & TÌNH YÊU BỀN BỈ VIỆT NAM',
    date: '15 Tháng 08, 2026',
    category: 'chien-dich-quang-cao',
    categoryName: 'Chiến dịch quảng cáo',
    thumbnail: '/brand/post-fallback.png',
    excerpt:
      'Tiếp nối hành trình tôn vinh giá trị truyền thống, chiến dịch truyền thông của Dầu gội dược liệu Nguyên Xuân chạm đến trái tim hàng triệu khán giả qua những câu chuyện nuôi dưỡng mái tóc và thanh xuân.',
    content: [
      'Không chỉ mang tới giải pháp chăm sóc tóc và da đầu từ 13 vị dược liệu cổ truyền, Nguyên Xuân còn lan tỏa nét đẹp văn hóa hiếu nghĩa và sự gắn kết giữa các thế hệ trong gia đình Việt qua chuỗi sự kiện “Tiệm Tóc Thanh Xuân”.',
    ],
  },
  {
    slug: 'chien-dich-bao-thanh-20-nam-tu-hao-tinh-hoa-dong-duoc',
    title: 'THUỐC HO BỔ PHẾ BẢO THANH – 20 NĂM TỰ HÀO TINH HOA ĐÔNG DƯỢC CHĂM SÓC HÔ HẤP GIA ĐÌNH VIỆT',
    date: '05 Tháng 09, 2026',
    category: 'chien-dich-quang-cao',
    categoryName: 'Chiến dịch quảng cáo',
    thumbnail: '/uploads/2024/08/Banner-thuoc-ho-bo-phe-Bao-Thanh-2024-.jpg',
    excerpt:
      'Chiến dịch kỷ niệm 20 năm nhãn hàng Thuốc ho bổ phế Bảo Thanh đồng hành bảo vệ sức khỏe lá phổi cho mọi thế hệ trong gia đình Việt Nam.',
    content: [
      'Ra đời năm 2006, Bảo Thanh đã trở thành biểu tượng kết hợp bài thuốc cổ phương Xuyên bối tỳ bà cao hơn 300 năm với công nghệ chiết xuất hiện đại chuẩn GMP-WHO.',
    ],
  },
  {
    slug: 'chien-dich-da-huong-dien-mao-moi-nang-niu-phu-nu-viet',
    title: 'DẠ HƯƠNG RA MẮT DIỆN MẠO MỚI: CHUYÊN BIỆT HÓA NHU CẦU CHĂM SÓC PHỤ NỮ HIỆN ĐẠI',
    date: '08 Tháng 03, 2026',
    category: 'chien-dich-quang-cao',
    categoryName: 'Chiến dịch quảng cáo',
    thumbnail: '/uploads/2026/03/KV-4-mau-1905x835-1.jpeg',
    excerpt:
      'Bốn phiên bản Dạ Hương mới (Chăm sóc toàn diện, Mềm mịn, Dịu nhẹ, Thoáng sạch) mang đến giải pháp cá nhân hóa phù hợp từng giai đoạn và làn da phụ nữ.',
    content: [
      'Sau hơn hai thập kỷ là nhãn hiệu dung dịch vệ sinh phụ nữ số 1 Việt Nam, Dạ Hương tiếp tục đổi mới với bộ 4 sản phẩm chuyên biệt có thiết kế thanh lịch, hiện đại và công thức thảo dược tối ưu.',
    ],
  },
  {
    slug: 'chien-dich-ngoc-chau-chuyen-gia-cham-soc-nuou-loi',
    title: 'NGỌC CHÂU CHUYÊN GIA – GIẢI PHÁP DƯỢC LIỆU BẢO VỆ LỢI & CHẮC CHÂN RĂNG TỪ GỐC',
    date: '20 Tháng 04, 2026',
    category: 'chien-dich-quang-cao',
    categoryName: 'Chiến dịch quảng cáo',
    thumbnail: '/uploads/2025/03/NC_Baner-web-26022025.webp',
    excerpt:
      'Đồng hành cùng các chuyên gia nha khoa hàng đầu nâng cao ý thức chăm sóc sức khỏe răng lợi cho cộng đồng.',
    content: [
      'Chiến dịch truyền thông của Kem đánh răng dược liệu Ngọc Châu nhấn mạnh tầm quan trọng của việc nuôi dưỡng nướu lợi khỏe mạnh từ thảo dược tự nhiên để giữ hàm răng bền chắc dài lâu.',
    ],
  },

  // ================= THƯ VIỆN =================
  {
    slug: 'thu-vien-hinh-anh-nha-may-duoc-pham-hoa-linh-chuan-gmp',
    title: 'THƯ VIỆN HÌNH ẢNH HỆ THỐNG NHÀ MÁY SẢN XUẤT HIỆN ĐẠI ĐẠT CHUẨN GMP-WHO & CGMP CỦA XNK TRUNG ƯƠNG 29',
    date: '10 Tháng 07, 2026',
    category: 'thu-vien',
    categoryName: 'Thư viện',
    thumbnail: '/theme-assets/img/about/nha_may.jpg',
    excerpt:
      'Toàn cảnh dây chuyền chiết xuất, bào chế tự động hóa và phòng kiểm nghiệm đạt chuẩn GLP tại hai nhà máy KCN Phùng (Hà Nội) và KCN Đồng Văn (Hà Nam).',
    content: [
      'Hai nhà máy quy mô lớn của XNK Trung ương 29 được trang bị hệ thống dây chuyền khép kín nhập khẩu từ châu Âu và khối G7, đảm bảo chất lượng đồng nhất trên từng sản phẩm.',
    ],
  },
  {
    slug: 'thu-vien-hoat-dong-tu-thuoc-bao-thanh-va-hoc-bong-da-huong',
    title: 'KHOẢNH KHẮC NHÂN ÁI: CHƯƠNG TRÌNH TỦ THUỐC BẢO THANH & HỌC BỔNG NỮ THẦY THUỐC TƯƠNG LAI',
    date: '14 Tháng 05, 2026',
    category: 'thu-vien',
    categoryName: 'Thư viện',
    thumbnail: '/uploads/2024/06/Chuong-trinh-cham-soc-suc-khoe-cong-dong.png',
    excerpt:
      'Hàng nghìn suất học bổng và tủ thuốc chăm sóc sức khỏe đã đến với sinh viên Y Dược và người dân vùng cao trên khắp mọi miền Tổ quốc.',
    content: [
      'Trách nhiệm xã hội luôn là một phần không tách rời trong triết lý phát triển bền vững của XNK Trung ương 29.',
    ],
  },

  // ================= GÓC SỨC KHỎE =================
  {
    slug: 'chu-dong-bao-ve-suc-khoe-ho-hap-khi-giao-mua-theo-chuyen-gia-dong-y',
    title: 'CHỦ ĐỘNG BẢO VỆ SỨC KHỎE HÔ HẤP KHI GIAO MÙA: KẾT HỢP DƯỠNG PHẾ TỪ GỐC THEO Y HỌC CỔ TRUYỀN',
    date: '02 Tháng 11, 2026',
    category: 'goc-suc-khoe',
    categoryName: 'Góc Sức Khỏe',
    thumbnail: '/uploads/2024/06/Chuong-trinh-cham-soc-suc-khoe-cong-dong.png',
    excerpt:
      'Thời tiết chuyển lạnh đột ngột dễ khiến ho, viêm họng, viêm phế quản tái phát. Theo Đông y, bên cạnh giảm triệu chứng ho đờm cần chú trọng bổ phế, dưỡng âm.',
    content: [
      'Theo nguyên lý Y học cổ truyền, phế chủ khí, tư hô hấp. Khi thời tiết hanh khô hoặc lạnh ẩm thất thường, tà khí dễ xâm nhập gây kích ứng đường hô hấp, sinh ho khan, ho có đờm, đau rát cổ họng.',
      'Việc sử dụng các thảo dược có tính bổ phế, hóa đờm, chỉ khái như Xuyên bối mẫu, Tỳ bà diệp, Cát cánh, Sa sâm, Ô mai và Mật ong giúp vừa làm dịu nhanh cơn ho vừa bồi bổ tạng phế, hạn chế tái phát.',
    ],
  },
  {
    slug: 'bi-quyet-cham-soc-rang-loi-khoe-manh-ngua-nhiet-mieng-bang- thao-duoc',
    title: 'BÍ QUYẾT CHĂM SÓC RĂNG LỢI CHẮC KHỎE, NGỪA VIÊM LỢI & NHIỆT MIỆNG TỪ THẢO DƯỢC THIÊN NHIÊN',
    date: '19 Tháng 09, 2026',
    category: 'goc-suc-khoe',
    categoryName: 'Góc Sức Khỏe',
    thumbnail: '/uploads/2024/06/KY-KET-HOP-TAC-CUNG-BENH-VIEN-RANG-HAM-MAT-TRUNG-UONG-TRONG-VIEC-CHAM-SOC-RANG-MIENG-CONG-DONG.png',
    excerpt:
      'Nướu lợi đóng vai trò nâng đỡ và nuôi dưỡng chân răng. Chăm sóc lợi bằng chiết xuất Cam thảo, Cúc La Mã, Trà xanh, Keo ong giúp hạn chế chảy máu chân răng hiệu quả.',
    content: [
      'Nhiều người chỉ chú ý làm trắng bề mặt men răng mà quên mất sức khỏe của mô nướu quanh răng. Vệ sinh răng miệng đúng cách 2 lần/ngày với kem đánh răng dược liệu giúp tăng tuần hoàn máu ở nướu, giữ hơi thở thơm mát và chân răng bền chắc.',
    ],
  },
  {
    slug: 'cham-soc-toc-va-da-dau-mua-hanh-kho-voi-duoc-lieu-phuong-dong',
    title: 'PHỤC HỒI TÓC KHÔ XƠ, GÃY RỤNG MÙA HANH KHÔ BẰNG LIỆU PHÁP DƯỢC LIỆU CỔ TRUYỀN',
    date: '25 Tháng 08, 2026',
    category: 'goc-suc-khoe',
    categoryName: 'Góc Sức Khỏe',
    thumbnail: '/uploads/2024/06/Duoc-pham-Hoa-Linh-tiep-suc-phong-trao-chay-bo-tich-cuc-tren-ca-nuoc.png',
    excerpt:
      'Bồ kết, Hà thủ ô, Bạch quả, Hương nhu, Cỏ mần trầu giúp tăng cường tuần hoàn máu dưới da đầu, nuôi dưỡng nang tóc chắc khỏe tự nhiên.',
    content: [
      'Thay vì lạm dụng hóa chất tẩy rửa mạnh làm mất lớp màng ẩm bảo vệ da đầu, xu hướng gội dưỡng sinh bằng dầu gội và dầu xả dược liệu đang được các chuyên gia da liễu khuyến khích để nuôi dưỡng mái tóc dày mượt lâu dài.',
    ],
  },
];

export function getPostsByCategory(cat: MediaCategorySlug): MediaPost[] {
  return MEDIA_POSTS.filter((p) => p.category === cat);
}

export function getPostBySlug(slug: string): MediaPost | undefined {
  return MEDIA_POSTS.find((p) => p.slug === slug);
}

export function getHomeNewsPosts(): MediaPost[] {
  return MEDIA_POSTS.filter((p) => p.featuredOnHome);
}
