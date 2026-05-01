export default function About() {
  return (
    <main className="min-h-screen bg-linear-to-br from-[#f6e0b5] via-[#e6c27a] to-[#b36a1e] px-6 py-12">
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold text-amber-950 mb-4">
          حول المنصة
        </h1>

        <p className="text-lg leading-9 text-amber-950 max-w-3xl mx-auto mb-10">
          منصة تعليمية تفاعلية لمادة الدراسات الاجتماعية، تهدف إلى شرح درس
          عصر الدولة القديمة بطريقة سهلة وممتعة، مع عرض أهم الملوك والإنجازات
          التاريخية باستخدام صور وبطاقات وأسئلة تساعدك على الفهم والمراجعة.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#f3e0b5]/90 p-6 rounded-3xl shadow-xl border border-[#e0c48f]">
            <div className="text-4xl mb-3">📚</div>
            <h2 className="text-2xl font-bold text-amber-950 mb-3">
              محتوى منظم
            </h2>
            <p className="text-gray-700 leading-7">
              الموضوعات مقسمة إلى بطاقات واضحة لتسهيل الوصول لكل جزء من الدرس.
            </p>
          </div>

          <div className="bg-[#f3e0b5]/90 p-6 rounded-3xl shadow-xl border border-[#e0c48f]">
            <div className="text-4xl mb-3">🧠</div>
            <h2 className="text-2xl font-bold text-amber-950 mb-3">
              تعلم تفاعلي
            </h2>
            <p className="text-gray-700 leading-7">
              المنصة تساعدك على الفهم من خلال شرح مبسط وصور وأسئلة اختبار ذاتي.
            </p>
          </div>

          <div className="bg-[#f3e0b5]/90 p-6 rounded-3xl shadow-xl border border-[#e0c48f]">
            <div className="text-4xl mb-3">🏺</div>
            <h2 className="text-2xl font-bold text-amber-950 mb-3">
              تصميم مناسب
            </h2>
            <p className="text-gray-700 leading-7">
              الألوان والصور مستوحاة من الحضارة المصرية القديمة وعصر الأهرام.
            </p>
          </div>
        </div>

        <div className="bg-[#f3e0b5]/90 rounded-3xl shadow-2xl border border-[#e0c48f] p-8 text-right">
          <h2 className="text-3xl font-bold text-amber-950 mb-5">
            أهداف المنصة
          </h2>

          <ul className="space-y-4 text-lg text-gray-800 leading-8">
            <li>✅ تبسيط درس عصر الدولة القديمة للطلاب والطالبات.</li>
            <li>✅ التعرف على أهم ملوك هذا العصر مثل زوسر، سنفرو، خوفو وخفرع.</li>
            <li>✅ ربط المعلومات التاريخية بالصور والعناصر البصرية.</li>
            <li>✅ تشجيع الطالب على المراجعة من خلال صفحة اختبر نفسك.</li>
            <li>✅ إتاحة تجربة تعليمية مجانية في أي وقت ومن أي مكان.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}