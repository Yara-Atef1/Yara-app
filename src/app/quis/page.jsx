"use client";

import { useState } from "react";

const quizData = [
  {
    title: "العصر العتيق",
    questions: [
      { q: "من وحد مملكتي الشمال والجنوب؟", options: ["مينا", "خوفو", "خفرع"], answer: "مينا" },
      { q: "عاصمة مصر الموحدة كانت؟", options: ["من نفر", "طيبة", "الإسكندرية"], answer: "من نفر" },
      { q: "العصر العتيق هو عصر؟", options: ["البناء والتأسيس", "الضعف", "الاحتلال"], answer: "البناء والتأسيس" },
    ],
  },
  {
    title: "عصر الدولة القديمة",
    questions: [
      { q: "لماذا سمي عصر الدولة القديمة بعصر بناة الأهرام؟", options: ["لبناء الأهرامات", "لكثرة الحروب", "لضعف الدولة"], answer: "لبناء الأهرامات" },
      { q: "تطور شكل المقبرة حتى وصل إلى؟", options: ["الهرم الكامل", "المعبد", "القصر"], answer: "الهرم الكامل" },
      { q: "دل بناء الأهرام على تقدم المصريين في؟", options: ["الهندسة والفلك", "الزراعة فقط", "الصيد"], answer: "الهندسة والفلك" },
    ],
  },
  {
    title: "الفنان المصري القديم",
    questions: [
      { q: "برع الفنان المصري القديم في فن؟", options: ["النحت", "الطيران", "الطباعة"], answer: "النحت" },
      { q: "من المواد التي استخدمها الفنان المصري؟", options: ["الحجر والخشب", "البلاستيك", "الحديد الحديث"], answer: "الحجر والخشب" },
      { q: "مثال على تماثيل هذا العصر؟", options: ["الكاتب الجالس", "تمثال الحرية", "برج إيفل"], answer: "الكاتب الجالس" },
    ],
  },
  {
    title: "الملك زوسر",
    questions: [
      { q: "زوسر مؤسس الأسرة؟", options: ["الثالثة", "الرابعة", "الخامسة"], answer: "الثالثة" },
      { q: "هرم زوسر يوجد في؟", options: ["سقارة", "الجيزة", "طيبة"], answer: "سقارة" },
      { q: "من شيد هرم زوسر؟", options: ["إيمحوتب", "خفرع", "أوناس"], answer: "إيمحوتب" },
    ],
  },
  {
    title: "الملك سنفرو",
    questions: [
      { q: "سنفرو مؤسس الأسرة؟", options: ["الرابعة", "الثالثة", "السادسة"], answer: "الرابعة" },
      { q: "لقب سنفرو بـ؟", options: ["المحسن المحبوب", "صاحب أبو الهول", "كاتب النصوص"], answer: "المحسن المحبوب" },
      { q: "ازدهرت مصر في عهده؟", options: ["اجتماعياً وتجارياً", "سياسياً فقط", "عسكرياً فقط"], answer: "اجتماعياً وتجارياً" },
    ],
  },
  {
    title: "الملك خوفو",
    questions: [
      { q: "خوفو بنى؟", options: ["الهرم الأكبر", "الهرم المدرج", "أبو الهول"], answer: "الهرم الأكبر" },
      { q: "يقع الهرم الأكبر في؟", options: ["الجيزة", "سقارة", "الأقصر"], answer: "الجيزة" },
      { q: "ازدهرت التجارة الخارجية في عهده مع؟", options: ["فينيقيا", "روما", "اليونان"], answer: "فينيقيا" },
    ],
  },
  {
    title: "الملك خفرع",
    questions: [
      { q: "خفرع صاحب؟", options: ["الهرم الأوسط", "الهرم الأكبر", "الهرم المدرج"], answer: "الهرم الأوسط" },
      { q: "أمر خفرع بنحت؟", options: ["أبو الهول", "نصوص الأهرام", "معابد الشمس"], answer: "أبو الهول" },
      { q: "جسم أبو الهول يدل على؟", options: ["القوة", "الضعف", "الزراعة"], answer: "القوة" },
    ],
  },
  {
    title: "الملك أوسر كاف",
    questions: [
      { q: "أوسر كاف مؤسس الأسرة؟", options: ["الخامسة", "الرابعة", "الثالثة"], answer: "الخامسة" },
      { q: "شيد أوسر كاف؟", options: ["معابد الشمس", "أبو الهول", "الهرم الأكبر"], answer: "معابد الشمس" },
      { q: "معابد الشمس كانت في؟", options: ["أبي صير", "طيبة", "منف"], answer: "أبي صير" },
    ],
  },
  {
    title: "الملك أوناس",
    questions: [
      { q: "أوناس آخر ملوك الأسرة؟", options: ["الخامسة", "الثالثة", "الرابعة"], answer: "الخامسة" },
      { q: "أول من كتب نصوص الأهرام هو؟", options: ["أوناس", "زوسر", "سنفرو"], answer: "أوناس" },
      { q: "كتبت نصوص الأهرام بهدف؟", options: ["حماية الملك في الآخرة", "التجارة", "الحروب"], answer: "حماية الملك في الآخرة" },
    ],
  },
  {
    title: "عصر الاضمحلال الأول",
    questions: [
      { q: "حدث الاضمحلال بسبب؟", options: ["ضعف السلطة المركزية", "قوة الدولة", "زيادة الأمن"], answer: "ضعف السلطة المركزية" },
      { q: "انتشرت في هذا العصر؟", options: ["الفوضى", "الوحدة", "النهضة"], answer: "الفوضى" },
      { q: "بدأ بعد نهاية؟", options: ["الدولة القديمة", "الدولة الحديثة", "العصر البطلمي"], answer: "الدولة القديمة" },
    ],
  },
  {
    title: "علاقة مصر بإفريقيا",
    questions: [
      { q: "اهتم ملوك الدولة القديمة بإفريقيا من أجل؟", options: ["التجارة وتأمين الحدود", "السياحة فقط", "الحروب فقط"], answer: "التجارة وتأمين الحدود" },
      { q: "من الرحالة المشهورين؟", options: ["حر خوف", "إيمحوتب", "أوسر كاف"], answer: "حر خوف" },
      { q: "العلاقة بين مصر وإفريقيا كانت علاقة؟", options: ["تعاون وتبادل ثقافي", "عداء دائم", "انعزال"], answer: "تعاون وتبادل ثقافي" },
    ],
  },
];

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const totalQuestions = quizData.length * 3;

  const score = quizData.reduce((total, topic, topicIndex) => {
    return (
      total +
      topic.questions.filter((q, qIndex) => {
        return answers[`${topicIndex}-${qIndex}`] === q.answer;
      }).length
    );
  }, 0);

  return (
    <main className="min-h-screen bg-linear-to-br from-[#f6e0b5] via-[#e6c27a] to-[#b36a1e] px-6 py-12">
      <h1 className="text-4xl font-extrabold text-center text-amber-950 mb-4">
        اختبر نفسك
      </h1>

      <p className="text-center text-amber-950 mb-10 text-lg">
        أجب عن الأسئلة ثم اضغط عرض النتيجة.
      </p>

      <div className="max-w-6xl mx-auto space-y-8">
        {quizData.map((topic, topicIndex) => (
          <section
            key={topicIndex}
            className="bg-[#f3e0b5]/95 border border-[#e0c48f] rounded-3xl shadow-2xl p-7"
          >
            <h2 className="text-2xl font-bold text-amber-950 mb-6">
              {topic.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {topic.questions.map((question, qIndex) => {
                const key = `${topicIndex}-${qIndex}`;
                const selected = answers[key];

                return (
                  <div key={qIndex} className="bg-[#fff4d6] rounded-2xl p-5 shadow">
                    <p className="font-bold text-gray-800 mb-4">
                      {qIndex + 1}- {question.q}
                    </p>

                    <div className="space-y-3">
                      {question.options.map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-2 bg-white/70 p-3 rounded-xl cursor-pointer hover:bg-amber-100 transition"
                        >
                          <input
                            type="radio"
                            name={key}
                            value={option}
                            onChange={() =>
                              setAnswers({ ...answers, [key]: option })
                            }
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>

                    {showResult && (
                      <div className="mt-4 text-sm font-bold">
                        {selected === question.answer ? (
                          <p className="text-green-700">إجابة صحيحة ✅</p>
                        ) : (
                          <p className="text-red-700">
                            خطأ ❌ الإجابة الصحيحة: {question.answer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="text-center">
          <button
            onClick={() => setShowResult(true)}
            className="bg-amber-900 text-white px-10 py-3 rounded-full text-lg font-bold hover:bg-amber-950 transition shadow-xl"
          >
            عرض النتيجة
          </button>

          {showResult && (
            <div className="mt-6 bg-[#f3e0b5] border border-[#e0c48f] rounded-3xl p-6 shadow-xl inline-block">
              <p className="text-2xl font-bold text-amber-950">
                نتيجتك: {score} من {totalQuestions}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}