Coffee Shop Landing Page - Next.js, TailwindCSS, Framer Motion Frontend Project

Một trang landing page hiện đại, hoàn toàn tương thích với mọi thiết bị dành cho quán cà phê được xây dựng bằng Next.js 14, React, TypeScript và TailwindCSS. Dự án này thể hiện các hiệu ứng hoạt ảnh nâng cao, hiệu ứng cuộn mượt mà và giao diện người dùng đẹp mắt, hoàn hảo để học lập trình frontend hiện đại.

<img width="1902" height="949" alt="image" src="https://github.com/user-attachments/assets/3291304b-d98b-4ef4-8f88-651fd962af71" />

![Screenshot 2024-09-13 at 01 48 08](https://github.com/user-attachments/assets/1c53b42c-90fd-4faf-9841-4829ff9ca684) 
![Screenshot 2024-09-13 at 01 48 43](https://github.com/user-attachments/assets/c6351c18-0505-4988-8393-ed4028379308) 
![Screenshot 2024-09-13 at 01 49 07](https://github.com/user-attachments/assets/079eb742-a55e-474a-aafb-153e0789346b) 
![Screenshot 2024-09-13 at 01 49 27](https://github.com/user-attachments/assets/5ccf96ea-f9ba-41d8-85b9-1ac3e117b785) 
![Screenshot 2024-09-13 at 01 51 04](https://github.com/user-attachments/assets/bef41b9a-4e79-4332-bab5-23d8617f3998) 
<img width="1904" height="953" alt="image" src="https://github.com/user-attachments/assets/2baa20ea-5a72-4cb1-a270-d3b95e4d0899" />


## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Component Documentation](#-component-documentation)
- [Key Features Explained](#-key-features-explained)
- [Reusing Components](#-reusing-components)
- [Code Examples](#-code-examples)
- [Deployment](#-deployment)
- [Keywords](#-keywords)
- [Conclusion](#-conclusion)

---

## 🎯 Project Overview

Đây là một trang web tĩnh với giao diện người dùng hiện đại dành cho quán cà phê. Dự án này thể hiện các phương pháp phát triển web hiện đại, bao gồm:
- **Next.js App Router** cho file-based routing
- **TypeScript** cho type safety
- **TailwindCSS** cho utility-first styling
- **Advanced Animations** sử dụng GSAP, Framer Motion, and Locomotive Scroll
- **SEO Optimization** cùng với comprehensive metadata
- **Responsive Design** tương thích trên mọi thiết bị

- Trang web bao gồm phần tiêu đề chính với video nền, hiển thị thực đơn cà phê, băng chuyền nhận xét khách hàng và hiệu ứng cuộn mượt mà xuyên suốt.

---

## ✨ Features

- 🎨 **Modern UI Design** - Giao diện đẹp, gọn gàng với kiểu chữ trang nhã.
- 📱 **Fully Responsive** - Tối ưu hóa cho thiết bị di động, máy tính bảng và máy tính để bàn
- 🎬 **Smooth Animations** - GSAP ScrollTrigger, Framer Motion, and Locomotive Scroll
- 🎥 **Video Background** - Video tự động phát
- 🎯 **SEO Optimized** - Siêu dữ liệu đầy đủ, Open Graph và Twitter Cards
- ⚡ **Performance** - Tối ưu hóa hình ảnh, tải phông chữ và phân tách mã.
- 🎭 **Interactive Elements** - Menu điều hướng động, hiệu ứng băng chuyền và hiệu ứng cuộn
- 🔤 **Custom Fonts** - Tích hợp Google Fonts (Cormorant Upright, Open Sans)
- 🎪 **Component-Based** - Các thành phần React dạng mô-đun, có thể tái sử dụng.

---

## 🛠️ Tech Stack

### Core Technologies

- **[Next.js 14.2.35](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[TailwindCSS 3.4](https://tailwindcss.com/)** - Utility-first CSS framework

### Animation Libraries

- **[Framer Motion 11.3](https://www.framer.com/motion/)** - React animation library
- **[GSAP 3.12](https://greensock.com/gsap/)** - Professional animation platform
- **[Locomotive Scroll 5.0](https://github.com/locomotivemtl/locomotive-scroll/)** - Smooth scrolling library

### Additional Libraries

- **[Swiper 11.1](https://swiperjs.com/)** - Chạm vào thanh trượt để xem nhận xét.
- **[React Icons 5.3](https://react-icons.github.io/react-icons/)** - Thư viện biểu tượng
- **[Split-Type](https://github.com/lukePeavey/SplitType)** - Tiện ích hoạt hình văn bản

---
## 📁 Project Structure

```bash
coffeeshop-1/
├── app/                          # Next.js App Router directory
│   ├── layout.tsx               # Root layout with metadata & fonts
│   ├── page.tsx                 # Home page component
│   ├── globals.css              # Global styles & Tailwind directives
│   └── favicon.ico              # Site favicon
│
├── components/                   # React components
│   ├── About.tsx                # About section with horizontal scroll
│   ├── Badge.tsx                # Decorative badge component
│   ├── Footer.tsx               # Footer with links & social icons
│   ├── Header.tsx               # Header with navigation
│   ├── Hero.tsx                 # Hero section with video
│   ├── OpeningHours.tsx         # Business hours display
│   ├── Separator.tsx            # Decorative separator line
│   ├── Testimonials.tsx         # Customer testimonials carousel
│   │
│   ├── Explore/                 # Explore section components
│   │   ├── Explore.tsx          # Main explore section
│   │   └── ExploreItem.tsx      # Individual coffee type item
│   │
│   ├── Menu/                    # Menu section components
│   │   ├── Menu.tsx             # Menu container
│   │   └── MenuItem.tsx         # Individual menu item
│   │
│   └── Nav/                     # Navigation components
│       ├── Nav.tsx              # Animated navigation container
│       └── NavList.tsx          # Navigation links with letter animation
│
├── public/                       # Static assets
│   └── assets/
│       ├── about/               # About section images
│       ├── explore/             # Explore section assets
│       ├── footer/              # Footer background
│       ├── hero/                # Hero video & overlay
│       ├── menu/                # Coffee menu images
│       ├── opening-hours/       # Opening hours assets
│       ├── logo.svg             # Site logo
│       └── separator-*.svg      # Separator graphics
│
├── next.config.mjs              # Next.js configuration
├── eslint.config.mjs            # cấu hình ESLint dùng module ES
├── tailwind.config.ts           # TailwindCSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies
└── README.md                    # Mô tả tổng quan về công nghệ sử dụng

---

## 🚀 Getting Started

### Prerequisites

Trước khi bắt đầu, hãy đảm bảo bạn đã cài đặt những thứ sau:
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm**, **yarn**, **pnpm**, or **bun** (comes with Node.js)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/ANLE1908/coffee-shop
   cd coffee-shop
   ```
2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**

   Mở browser chạy [http://localhost:3000](http://localhost:3000)

---

## 🔐 Environment Variables

**Important Note:** Đây là một dự án giao diện người dùng tĩnh và không yêu cầu bất kỳ biến môi trường nào. Dự án hoạt động hoàn toàn mà không cần tệp `.env`.

---

## 📜 Available Scripts

### Development

```bash
npm run dev
```Khởi chạy máy chủ môi trường Development [http://localhost:3000](http://localhost:3000) với tính năng hot-reloading được bật.

### Production Build

```bash
npm run build
```

Tạo bản dựng sản phẩm được tối ưu hóa của ứng dụng trong thư mục `.next`.

### Linting

```bash
npm run lint
```

Chạy ESLint để kiểm tra chất lượng mã và các lỗi tiềm ẩn.

---

## 📚 Component Documentation

### Core Components

#### 1. **Header Component** (`components/Header.tsx`)

Phần đầu trang web với logo và menu điều hướng động dành cho thiết bị di động.

**Features:**

- Logo liên kết đến trang chủ
- Nút menu hamburger với hiệu ứng biến đổi động
- Menu điều hướng trên thiết bị di động với hiệu ứng chuyển động chiều cao mượt mà.
- Định vị tuyệt đối để chồng lớp nội dung

**Usage:**

```tsx
import Header from "@/components/Header";

// Used in layout.tsx
<Header />;
```

**Key Technologies:**

- `useState` để quản lý trạng thái menu
- Framer Motion's `AnimatePresence` cho hoạt ảnh thoát
- Hiệu ứng chuyển tiếp CSS cho hoạt ảnh biểu tượng hamburger

---

#### 2. **Hero Component** (`components/Hero.tsx`)

Phần chính của trang web với video nền và lời kêu gọi hành động.
**Features:**

- Video nền toàn màn hình (tự động phát, lặp lại, tắt tiếng)
- Lớp phủ tối giúp dễ đọc văn bản
- Hiệu ứng cuộn thị sai sử dụng Locomotive Scroll
- Chiều cao tự động điều chỉnh (80vh trên thiết bị di động, toàn màn hình trên máy tính để bàn)

**Usage:**

```tsx
import Hero from "@/components/Hero";

// Used in page.tsx
<Hero />;
```

**Key Technologies:**

- HTML5 `<video>` element
- Locomotive Scroll `data-scroll` attributes for parallax
- Next.js Image component for badge

---

#### 3. **About Component** (`components/About.tsx`)

Phần cuộn ngang hiển thị thông tin công ty.

**Features:**

- GSAP ScrollTrigger cho khả năng cuộn ngang mượt mà
- Ba bảng: "Hành trình của chúng tôi", "Lời hứa của chúng tôi", "Đội ngũ của chúng tôi"
- Phần được ghim khi cuộn để có trải nghiệm sống động hơn
- Tương thích: chỉ văn bản trên thiết bị di động, văn bản + hình ảnh trên máy tính để bàn

**Usage:**

```tsx
import About from "@/components/About";

// Used in page.tsx
<About />;
```

**Key Technologies:**

- Plugin GSAP ScrollTrigger
- Sử dụng `useLayoutEffect` để thiết lập hoạt ảnh
- Sử dụng `useRef` để nhắm mục tiêu các phần tử DOM
- Hoạt ảnh dịch chuyển ngang (-200vw)

**Code Snippet:**

```tsx
useLayoutEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const animation = gsap.fromTo(
    scrollableSectionRef.current,
    { translateX: 0 },
    {
      translateX: "-200vw",
      ease: "none",
      scrollTrigger: {
        trigger: scrollTriggerRef.current,
        start: "top top",
        end: "1800vw top",
        scrub: 0.6,
        pin: true,
      },
    }
  );

  return () => animation.kill();
}, []);
```

---

#### 4. **Menu Component** (`components/Menu/Menu.tsx`)

Hiển thị thực đơn cà phê theo bố cục lưới thích ứng.

**Features:**

- Bố cục dạng lưới: 1 cột trên thiết bị di động, 2 cột trên máy tính để bàn
- 10 mục menu với hình ảnh, tên, mô tả và giá cả
- Tiêu đề phần với tiêu đề và đường phân cách
- Nút kêu gọi hành động
**Usage:**

```tsx
import Menu from "@/components/Menu/Menu";

// Used in page.tsx
<Menu />;
```

**Key Technologies:**

- CSS Grid cho bố cục đáp ứng
- Ánh xạ mảng để hiển thị mục động
- TypeScript `as const` để đảm bảo an toàn kiểu dữ liệu

---

#### 5. **MenuItem Component** (`components/Menu/MenuItem.tsx`)

Hiển thị từng món ăn riêng lẻ với hình ảnh tròn và giá cả.

**Features:**

- Hình ảnh sản phẩm dạng tròn
- Tên sản phẩm (chữ in hoa, đậm)
- Viền trang trí dạng nét đứt
- Giá được định dạng đến 2 chữ số thập phân
- Mô tả sản phẩm

**Props:**

```typescript
type PropsType = {
  imgSrc: `/${string}`; // Image path (must start with '/')
  name: string; // Item name
  description: string; // Item description
  price: number; // Item price
};
```

**Usage:**

```tsx
<MenuItem
  imgSrc="/assets/menu/coffee-1.png"
  name="Espresso"
  description="Rich and bold shot of coffee"
  price={3.3}
/>
```

---

#### 6. **Testimonials Component** (`components/Testimonials.tsx`)

Băng chuyền đánh giá của khách hàng với các mũi tên điều hướng.

**Features:**

- Triển khai carousel Swiper.js
- Mũi tên điều hướng để điều khiển thủ công
- Nhiều thẻ đánh giá
- Hiển thị tên và nghề nghiệp của khách hàng
- Trang trí biểu tượng báo giá

**Usage:**

```tsx
import Testimonials from "@/components/Testimonials";

// Used in page.tsx
<Testimonials />;
```

**Key Technologies:**

- Các thành phần Swiper React
- Mô-đun điều hướng cho mũi tên
- Biểu tượng React cho ký hiệu trích dẫn

---

#### 7. **Explore Component** (`components/Explore/Explore.tsx`)

Trình bày các loại cà phê khác nhau theo bố cục ba cột.

**Features:**

- Bố cục ba cột: Các mục bên trái | Hình ảnh ở giữa | Các mục bên phải
- Hiệu ứng thị sai trên hình ảnh ở giữa
- Tương thích: xếp chồng theo chiều dọc trên thiết bị di động
- Bốn loại sản phẩm cà phê (2 sản phẩm mỗi bên)

**Usage:**

```tsx
import Explore from "@/components/Explore/Explore";

// Used in page.tsx
<Explore />;
```

---

#### 8. **Nav Component** (`components/Nav/Nav.tsx`)

Menu điều hướng động trên thiết bị di động.

**Features:**

- Hiệu ứng chuyển động chiều cao (0 đến 85vh)
- Hiệu ứng chuyển đổi mở rộng/thu gọn mượt mà
- Chứa thành phần NavList
- Định vị tuyệt đối để phủ lên nội dung

**Key Technologies:**

- Các biến thể Framer Motion cho hoạt ảnh chiều cao
- Hàm làm mượt bậc ba-bezier tùy chỉnh
- Hoạt ảnh thoát với AnimatePresence

---

#### 9. **NavList Component** (`components/Nav/NavList.tsx`)

Các liên kết điều hướng có hiệu ứng hoạt hình từng chữ cái.

**Features:**

- Mỗi chữ cái trong liên kết sẽ chuyển động riêng lẻ
- Hiệu ứng chuyển động so le: các chữ cái chuyển động theo trình tự
- Hiệu ứng trượt lên khi vào, trượt xuống khi ra
- Hiệu ứng di chuột làm thay đổi màu chữ

**Key Technologies:**

- Framer Motion cho hoạt ảnh chữ cái
- Tính toán độ trễ tùy chỉnh để tạo hiệu ứng so le
- Tách chuỗi và ánh xạ cho chữ cái

**Code Snippet:**

```tsx
const getLetter = (name: string) => {
  let letters: JSX.Element[] = [];
  name.split("").forEach((letter, index) => {
    letters.push(
      <motion.span
        variants={letterAnim}
        custom={[index * 0.04, (name.length - index) * 0.01]}
        key={index}
      >
        {letter}
      </motion.span>
    );
  });
  return letters;
};
```

---

#### 10. **Badge Component** (`components/Badge.tsx`)

Thành phần huy hiệu/biểu tượng trang trí có thể tái sử dụng.

**Props:**

```typescript
type PropsType = {
  containerStyles: string; // Tailwind CSS classes for sizing
};
```

**Usage:**

```tsx
<Badge containerStyles="w-[180px] h-[180px]" />
```

---

#### 11. **Separator Component** (`components/Separator.tsx`)

Thành phần đường phân cách/ngăn cách trang trí.
**Props:**

```typescript
{ bg?: "accent" | "white" } // Color variant (default: "white")
```

**Usage:**

```tsx
<Separator bg="accent" />  // Gold accent color
<Separator />              // White (default)
```

---

#### 12. **Footer Component** (`components/Footer.tsx`)

Chân trang bao gồm các liên kết điều hướng, biểu tượng mạng xã hội và thông tin bản quyền.

**Features:**

- Hình nền với lớp phủ tối màu
- Logo liên kết trang chủ
- Các liên kết điều hướng (dọc trên thiết bị di động, ngang trên máy tính để bàn)
- Biểu tượng mạng xã hội (YouTube, Facebook, Twitter, Instagram)
- Thông báo bản quyền

**Usage:**

```tsx
import Footer from "@/components/Footer";

// Used in layout.tsx
<Footer />;
```

---

## 🎨 Key Features Explained

### 1. **Cuộn mượt mà với tính năng Locomotive Scroll**

Locomotive Scroll Cung cấp khả năng cuộn mượt mà, hiệu quả với hiệu ứng thị sai.

**Implementation:**

```tsx
// In page.tsx
useEffect(() => {
  const loadLocomotiveScroll = async () => {
    const LocomotiveScroll = (await import("locomotive-scroll")).default;
    new LocomotiveScroll();
  };
  loadLocomotiveScroll();
}, []);
```

**Usage in Components:**

```tsx
<div data-scroll data-scroll-speed="0.4" className="...">
  Content with parallax effect
</div>
```

- `data-scroll`: Enables scroll detection
- `data-scroll-speed`: Parallax speed (0.4 = moves 40% of scroll speed)

---

### 2. **GSAP ScrollTrigger Cuộn ngang**

Phần Giới thiệu sử dụng GSAP ScrollTrigger để tạo hiệu ứng cuộn ngang được điều khiển bởi cuộn dọc.

**Key Concepts:**

- **ScrollTrigger**: Plugin GSAP dành cho hoạt ảnh cuộn
- **Pin**: Giữ phần tử trong khung nhìn khi cuộn
- **Scrub**: Hiệu ứng chuyển động mượt mà theo vị trí cuộn.
- **translateX**:Di chuyển theo chiều ngang (-200vw = 2 chiều rộng khung nhìn)

---

### 3. **Framer Motion Animations**

Framer Motion cung cấp các hoạt ảnh khai báo cho các thành phần React.

**Example - Height Animation:**

```tsx
const heightAnimation = {
  initial: { height: 0 },
  open: {
    height: "85vh",
    transition: { duration: 1, ease: [0.75, 0, 0.23, 1] },
  },
  close: { height: 0 },
};

<motion.nav variants={heightAnimation} animate="open" />;
```

**Example - Letter Animation:**

```tsx
const letterAnim = {
  initial: { y: "100%", opacity: 0 },
  enter: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i[0] },
  }),
};
```

---

### 4. **Responsive Design với TailwindCSS**

TailwindCSS cung cấp các lớp tiện ích cho thiết kế đáp ứng.

**Breakpoints:**

```typescript
sm: "640px"; // Small devices (tablets)
md: "768px"; // Medium devices (small laptops)
lg: "960px"; // Large devices (laptops)
xl: "1430px"; // Extra large devices (desktops)
```

**Usage:**

```tsx
<div className="text-base xl:text-xl">
  {/* Base size on mobile, larger on xl screens */}
</div>

<div className="hidden xl:flex">
  {/* Hidden on mobile, visible on xl screens */}
</div>
```

---

### 5. **SEO Optimization**

Tệp layout.tsx bao gồm siêu dữ liệu SEO toàn diện.

**Features:**

- Tiêu đề trang hỗ trợ mẫu
- Mô tả meta
- Thẻ Open Graph (Facebook, LinkedIn)
- Thẻ Twitter Card
- Mảng từ khóa
- Thông tin tác giả
- Chỉ thị Robots
- URL chuẩn

**Example:**

```tsx
export const metadata: Metadata = {
  title: {
    default: "Coffee & Joy - Zenbrew | Premium Coffee Shop Experience",
    template: "%s | Coffee & Joy - Zenbrew",
  },
  description: "Experience the joy of exceptional coffee...",
  openGraph: {
    type: "website",
    url: "https://coffeeshop-arnob.vercel.app",
    images: [{ url: "/assets/logo.svg", width: 1200, height: 630 }],
  },
};
```

---

## 🔄 Tái sử dụng các thành phần

### Cách tái sử dụng các thành phần trong các dự án khác

#### 1. **Badge Component**

Thành phần Badge có khả năng tái sử dụng cao cho mọi nhu cầu về biểu tượng trang trí.
**Steps to Reuse:**

1. Sao chép `components/Badge.tsx` vào dự án của bạn
2. Đảm bảo bạn có tệp SVG huy hiệu trong thư mục public
3. Nhập và sử dụng:

```tsx
import Badge from "@/components/Badge";

<Badge containerStyles="w-[100px] h-[100px]" />;
```

---

#### 2. **Separator Component**

Hoàn hảo để làm vách ngăn trong bất kỳ dự án nào.

**Steps to Reuse:**

1. Sao chép `components/Separator.tsx`
2. Thêm các tệp SVG phân tách vào thư mục public/assets
3. Tùy chỉnh màu sắc trong thành phần hoặc tạo các biến thể SVG mới

```tsx
import Separator from "@/components/Separator";

<Separator bg="accent" />;
```

---

#### 3. **MenuItem Component**

Có thể tùy chỉnh để hiển thị bất kỳ sản phẩm/thực đơn nào.

**Customization Example:**

```tsx
// Change for different product types
<MenuItem
  imgSrc="/assets/products/product-1.png"
  name="Product Name"
  description="Product description"
  price={29.99}
/>
```

---

#### 4. **Header với Animated Navigation**

Mẫu tiêu đề có thể tái sử dụng với menu dành cho thiết bị di động.

**Customization:**

- Cập nhật nguồn logo
- Chỉnh sửa các liên kết điều hướng trong thành phần Header
- Điều chỉnh thời gian hoạt ảnh trong thành phần Nav
- Thay đổi bảng màu thông qua các lớp Tailwind

---

## 💻 Code Examples

### Example 1: Creating a New Section Component

```tsx
// components/NewSection.tsx
"use client";

import Badge from "./Badge";
import Separator from "./Separator";

const NewSection = () => {
  return (
    <section className="py-12 xl:py-16 bg-primary">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <Badge containerStyles="w-[120px] h-[120px] mx-auto mb-4" />
          <h2 className="h2 text-white">Section Title</h2>
          <Separator bg="accent" />
        </div>
        {/* Your content here */}
      </div>
    </section>
  );
};

export default NewSection;
```

---

### Example 2: Adding a New Menu Item

```tsx
// In components/Menu/Menu.tsx
const menuItems = [
  // ... existing items
  {
    imgSrc: "/assets/menu/coffee-6.png",
    name: "New Coffee",
    description: "Description of new coffee",
    price: 4.99,
  },
] as const;
```

---

### Example 3: Custom Animation with Framer Motion

```tsx
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

<motion.div variants={fadeInUp} initial="initial" animate="animate">
  Animated Content
</motion.div>;
```

---

### Example 4: Using Tailwind Custom Colors

```tsx
// Access custom colors from tailwind.config.ts
<div className="bg-primary text-white">
  {/* Primary background, white text */}
</div>

<div className="text-accent hover:text-accent-hover">
  {/* Accent color with hover state */}
</div>
```

---

### Example 5: Responsive Image with Next.js Image

```tsx
import Image from "next/image";

<Image
  src="/assets/example.jpg"
  width={800}
  height={600}
  alt="Description"
  quality={100}
  priority // For above-the-fold images
  className="object-cover"
/>;
```

---

## 🏷️ Keywords

Next.js, React, TypeScript, TailwindCSS, Coffee Shop Website, Framer Motion, Locomotive Scroll, GSAP, Swiper, Animation, Parallax Scrolling, Smooth Scroll, Responsive Design, Mobile-First, SEO Optimization, Open Graph, Twitter Cards, Component-Based Architecture, Frontend Development, Web Development, Landing Page, Modern UI, UX Design, Performance Optimization, Code Splitting, Image Optimization, Font Optimization, Static Site Generation, App Router, Server Components, Client Components, React Hooks, useState, useEffect, useLayoutEffect, useRef, Custom Hooks, TypeScript Interfaces, Utility-First CSS, CSS-in-JS, Web Animations, Scroll Animations, Carousel, Slider, Video Background, Hero Section, Testimonials, Menu Display, Navigation Menu, Mobile Navigation, Footer, Social Media Icons, Reusable Components, Educational Project, Learning Resource, Portfolio Project

---

## 🎓 Learning Resources

### Official Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Locomotive Scroll Documentation](https://scroll.locomotive.ca/docs)

### Recommended Tutorials

- [Next.js Learn Course](https://nextjs.org/learn)
- [React Official Tutorial](https://react.dev/learn)
- [TailwindCSS Tutorial](https://tailwindcss.com/docs/utility-first)

---

## 📝 Conclusion

Dự án trang đích cho quán cà phê này thể hiện các phương pháp phát triển giao diện người dùng hiện đại và là một nguồn tài liệu học tập tuyệt vời. Nó trình bày:

- **Công nghệ hiện đại**: Next.js 14 với App Router, React 18, TypeScript và TailwindCSS
- **Hoạt ảnh nâng cao**: Nhiều thư viện hoạt ảnh hoạt động liền mạch với nhau
- **Thực tiễn tốt nhất**: Tối ưu hóa SEO, tối ưu hóa hiệu năng, thiết kế đáp ứng
- **Chất lượng mã**: TypeScript cho tính an toàn kiểu dữ liệu, kiến ​​trúc dựa trên thành phần, cấu trúc mã sạch
- **Trải nghiệm người dùng**: Hoạt ảnh mượt mà, điều hướng trực quan, tương tác hấp dẫn

---

Thank you! 😊

---
