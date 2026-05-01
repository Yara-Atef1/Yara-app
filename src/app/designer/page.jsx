export default function Designer() {
  return (
    <main className="min-h-screen bg-linear-to-br from-[#f6e0b5] via-[#e6c27a] to-[#b36a1e] px-6 py-12">
      <section className="max-w-4xl mx-auto bg-[#f3e0b5]/95 rounded-3xl shadow-2xl border border-[#e0c48f] p-8 text-center">
        
        <div className="flex justify-center gap-130 mb-6">
          <img src="/images/الجامعة.png" className="h-40 object-contain" />
          <img src="/images/القسم-2.png" className="h-40 object-contain" />
        </div>

        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-amber-900 shadow-xl mb-6">
  <img
    src="/images/صورتي.jpg"
    alt="profile"
    className="w-full h-full object-cover"
  />
</div>

        <h1 className="text-4xl font-extrabold text-amber-950 mb-3">
          يارا عاطف سيد محمود
        </h1>

        <p className="text-xl text-gray-800 mb-8">
          مصممة ومبرمجة ومطورة المنصة التعليمية
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right mb-8">
          <div className="bg-[#f3e7c4] p-5 rounded-2xl shadow">
            <h2 className="font-bold text-amber-950 mb-2">البيانات الدراسية</h2>
            <p>الفرقة: الثالثة</p>
            <p>القسم: تكنولوجيا التعليم</p>
            <p>الشعبة: معلم حاسب آلي</p>
            <p>الجامعة: جامعة عين شمس</p>
          </div>

          <div className="bg-[#f3e7c4] p-5 rounded-2xl shadow">
            <h2 className="font-bold text-amber-950 mb-2">تحت إشراف</h2>
            <p>د. أمل</p>
            <p>د. محمد عادل</p>
          </div>
        </div>

        <div className="bg-white/190 rounded-2xl p-6 shadow mb-6">
          <h2 className="text-2xl font-bold text-amber-950 mb-3">
            فكرة المشروع
          </h2>
          <p className="leading-8 text-gray-800">
            تم تصميم هذه المنصة التعليمية لشرح درس عصر الدولة القديمة بطريقة
            تفاعلية وبصرية تساعد الطلاب على التعلم بسهولة، من خلال الموضوعات
            المصورة والاختبارات الذاتية.
          </p>
        </div>

        <div className="bg-[#f3e7c4] rounded-2xl p-6 shadow inline-block">
          <p className="font-bold text-amber-950 mb-3">QR Code للمشروع</p>
          <div className="w-40 h-40 bg-[#f3e7c4] border-4 border-amber-900 rounded-xl flex items-center justify-center text-gray-500">
           <img src="/images/الباركود.png" className="w-40 h-40 object-contain rounded-xl" />
           
          </div>
        </div>
      </section>
    </main>
  );
}