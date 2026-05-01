"use client";

export default function Contact() {
  return (
    <main className="min-h-screen bg-linear-to-br from-[#f6e0b5] via-[#e6c27a] to-[#b36a1e] px-6 py-12">

      {/* عنوان */}
      <h1 className="text-4xl font-bold text-center mb-6 text-amber-950">
        تواصل معنا
      </h1>

      {/* 📱 رقم الموبايل (بره الكارت) */}
      <p className="text-center text-xl text-amber-900 mb-8 font-semibold">
        📞 01012345678
      </p>

      {/* الكارت */}
      <div className="max-w-2xl mx-auto bg-[#f3e0b5]/90 p-8 rounded-3xl shadow-2xl border border-[#e0c48f]">

        <input
          type="text"
          placeholder="اسمك"
          className="w-full mb-4 p-3 rounded-xl border border-amber-900 bg-[#fff4d6]"
        />

        <input
          type="email"
          placeholder="البريد الإلكتروني"
          className="w-full mb-4 p-3 rounded-xl border border-amber-900 bg-[#fff4d6]"
        />

        <input
          type="tel"
          placeholder="رقم الموبايل"
          className="w-full mb-4 p-3 rounded-xl border border-amber-900 bg-[#fff4d6]"
        />

        <textarea
          placeholder="رسالتك"
          className="w-full mb-5 p-3 rounded-xl border border-amber-900 bg-[#fff4d6] h-28"
        />

        <button className="block mx-auto bg-amber-800 text-white px-8 py-3 rounded-xl hover:bg-amber-950 transition">
          إرسال
        </button>

      </div>

    </main>
  );
}