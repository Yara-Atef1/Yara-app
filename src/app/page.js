import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#f7d9a3] via-[#f3c678] to-[#b66a1c] px-6 py-20 text-center">

      {/* خلفية متحركة */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -bottom-30 left-[10%] w-105 h-105 bg-amber-200 rotate-45 animate-pulse"></div>
        <div className="absolute -bottom-40 right-[18%] w-125 h-125 bg-orange-300 rotate-45 animate-bounce"></div>
        <div className="absolute top-24 left-20 text-7xl animate-pulse">𓂀</div>
        <div className="absolute top-40 right-24 text-6xl animate-bounce">𓃭</div>
        <div className="absolute bottom-24 left-1/2 text-8xl animate-pulse">𓉴</div>
      </div>

      {/* المحتوى */}
      <section className="relative z-10 max-w-5xl mx-auto">

        <h1 className="text-5xl font-extrabold text-amber-950 mb-4">
          عصر الدولة القديمة
        </h1>

        <p className="text-xl text-amber-950 mb-12">
          عصر بناة الأهرام وملوك الحضارة المصرية القديمة
        </p>

<p className="text-xl text-amber-950 mb-12">
          متاحة مجاناً عبر الانترنت
        </p>


        {/* 🔥 الكارت الاحترافي */}
        <div className="group bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-10 transition duration-500 hover:scale-105 hover:bg-white/30">

          <div className="text-5xl mb-5 group-hover:rotate-6 transition">
            👑
          </div>

          <h2 className="text-3xl font-bold text-amber-950 mb-5">
            الطلبة / الطالبات
          </h2>

          <p className="text-lg leading-8 text-gray-800 mb-8">
            تعلم منهجك بطريقة سهلة وتفاعلية لتتميز بين زملائك
          </p>

          <Link href="/units">
            <button className="bg-amber-800 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg transition duration-300 hover:bg-amber-950 hover:shadow-2xl hover:-translate-y-1">
              ابدأ رحلتك التعليمية الآن
            </button>
          </Link>
        </div>

        {/* الجملة */}
        <p className="mt-10 text-2xl font-bold text-amber-950">
          تجربة تعليمية ممتعة وفريدة، مجانًا في أي وقت ومن أي مكان!
        </p>

      </section>
    </main>
  );
}