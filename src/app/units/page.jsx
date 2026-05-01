import Link from "next/link";

const topics = [
  {
    title: "العصر العتيق",
    desc: "عصر بداية الأسرات وتوحيد القطرين",
    image: "/images/عصر-الدولة-القديمة.jpg",
  },
  {
    title: "عصر الدولة القديمة",
    desc: "عصر بناة الأهرام وتطور العمارة",
    image: "/images/عصر-بناة-الاهرام.jpg",
  },
  {
    title: "الفنان المصري القديم",
    desc: "النحت والفنون في مصر القديمة",
    image: "/images/النحت.jpg",
  },
  {
    title: "الملك زوسر",
    desc: "صاحب الهرم المدرج بسقارة",
    image: "/images/الملك-زوسر.jpg",
  },
  {
    title: "الملك سنفرو",
    desc: "مؤسس الأسرة الرابعة",
    image: "/images/تمثال-الملك-سنفرو.jpg",
  },
  {
    title: "الملك خوفو",
    desc: "باني الهرم الأكبر",
    image: "/images/خوفو.jpg",
  },
  {
    title: "الملك خفرع",
    desc: "صاحب الهرم الأوسط وأبو الهول",
    image: "/images/خفرع.png",
  },
  {
    title: "الملك أوسر كاف",
    desc: "مؤسس الأسرة الخامسة",
    image: "/images/تمثال-الملك-اوسركاف.png",
  },
  {
    title: "الملك أوناس",
    desc: "نصوص الأهرام والمعتقدات الدينية",
    image: "/images/تمثال-الملك-اوناس.png",
  },
  {
    title: "عصر الاضمحلال الأول",
    desc: "عصر الضعف والفوضى",
    image: "/images/عصر-الاضمحلال.jpg",
  },
  {
    title: "علاقة مصر بإفريقيا في العصر الدولة القديمة",
    desc: "التجارة والرحلات والعلاقات الثقافية",
    image: "/images/افريقيا.jpg",
  },
];

export default function Units() {
  return (
    <main className="p-10 bg-[#f5d89d] min-h-screen">
      <section className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-amber-950 mb-3">
            موضوعات الدرس
          </h1>

          <p className="text-gray-700">
            اختر موضوعًا لبدء التعلم عن عصر الدولة القديمة في مصر.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {topics.map((topic, i) => (
            <Link key={i} href={`/units/lesson?id=${i + 1}`}>
              <article className="group bg-[#f0dcb0c0] border border-[#e0c48f] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="relative h-52 bg-[#f7e4bd] overflow-hidden">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-4 right-4 bg-amber-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                    الموضوع {i + 1}
                  </span>
                </div>

                <div className="p-6 text-center">
                  <h2 className="text-2xl font-bold text-amber-950 mb-2">
                    {topic.title}
                  </h2>

                  <p className="text-gray-700 mb-5 leading-7">
                    {topic.desc}
                  </p>

                  <div className="inline-block bg-amber-800 text-white px-5 py-2 rounded-xl group-hover:bg-amber-950 transition">
                    ابدأ التعلم
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}