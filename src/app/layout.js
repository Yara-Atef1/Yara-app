import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>

        {/* Navbar */}
        <nav className="bg-linear-to-r from-amber-900 via-amber-700 to-amber-500 text-white p-4 flex justify-between items-center shadow-lg">

          <h1 className="font-bold text-xl">منصة تعليمية لمادة الدراسات الاجتماعية</h1>

          <div className="flex gap-6">
            <Link href="/">الرئيسية</Link>
            <Link href="/units">الموضوعات</Link>
            <Link href="/about">حول المنصة</Link>
            <Link href="/contact">تواصل معنا</Link>
            <Link href="/quis">اختبر نفسك</Link>
            <Link href="/designer">مصممة المنصة</Link>
          </div>

        </nav>

        {children}
<footer className="bg-amber-900 text-white text-center p-5 mt-10">

  <div className="flex justify-center gap-4 mb-2">
    <img src="/images/القسم-2.png" className="h-10" />
    <img src="/images/الجامعة.png" className="h-10" />
  </div>

  <p className="text-sm">
    تصميم: يارا عاطف سيد محمود  |
    الفرقة الثالثة |
    قسم تكنولوجيا التعليم |
    جامعة عين شمس
  </p>

  <p className="text-sm mt-1">
    تحت إشراف: د. أمل & د. محمد عادل
  </p>

</footer>
      </body>
    </html>
 );

}