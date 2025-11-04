
import NextTopLoader from 'nextjs-toploader';
import './globals.css'; // อย่าลืม import CSS หลัก

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* 👈 เพิ่ม NextTopLoader ที่นี่ */}
        <NextTopLoader 
            color="#00A7C7" // สีของแถบโหลด (กำหนดเป็นสีฟ้า/เขียวเพื่อให้ดูสวยงาม)
            initialPosition={0.08} // เริ่มต้นที่ 8%
            crawlSpeed={200} 
            height={3} // ความหนาของแถบ
            showSpinner={false} // ตั้งค่าเป็น false เพราะเราต้องการแค่แถบด้านบน
        />
        {children}
      </body>
    </html>
  );
}