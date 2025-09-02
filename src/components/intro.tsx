import Image from "next/image";

export default function Intro() {
    return (
        <section className="flex flex-col items-center justify-center text-center pt-6 pb-7">
            {/* 이미지 */}
            <div className="relative flex flex-col items-center gap-3">
                <Image
                    src="/picture/22444.jpg"
                    alt="은유정 프로필"
                    width={170}
                    height={170}
                    className="rounded-full object-cover shadow-md"
                    priority
                />
            </div>

            {/* 소개 */}
            <div className="mt-4 space-y-3">
                <div>기능의 목적과 이유를 먼저 고민하는</div>

                <h1 className="text-3xl sm:text-4xl font-bold">
                    백엔드 개발자 <span className="text-emerald-500">은유정</span>입니다.
                </h1>

                <p className="text-gray-600 text-base max-w-xl mx-auto leading-relaxed">
                    데이터 흐름을 설계하고, 효율적이고 실용적인 개발을 통해 안정적인 결과를
                    실현하는 개발자를 지향합니다.
                </p>
            </div>

            {/* 버튼 */}
            <div className="mt-5 flex gap-4">
                {[
                    { text: "Email", href: "mailto:sjrnfl7@gmail.com" },
                    { text: "Github", href: "https://github.com/chicEun?tab=repositories" },
                    { text: "Blog", href: "https://chic09.tistory.com" },
                ].map((btn) => (
                    <a
                        key={btn.text}
                        href={btn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold hover:bg-emerald-200"
                    >
                        {btn.text}
                    </a>
                ))}
            </div>
        </section>
    );
}
