import type { Metadata } from 'next';
import './globals.css';
import './v3.css';
import './v9.css';
import './v10.css';
import './v11.css';
import './v12.css';

export const metadata: Metadata = {
  title: '食鲜 · 美食生活数字化体验设计',
  description: '食鲜美食生活数字化体验设计作品集',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" data-type="product"><body>{children}</body></html>;
}
