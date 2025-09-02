import { JSX } from "react";
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaAws, FaGithub,
} from "react-icons/fa";
import {
    SiTypescript, SiPostgresql, SiPrisma, SiRedis, SiMysql, SiNextdotjs,
    SiSequelize, SiJsonwebtokens, SiTailwindcss, SiSolidity, SiRuff,
    SiWeb3Dotjs, SiIpfs, SiVercel, SiPostman, SiExpress,
} from "react-icons/si";

type IconItem = { icon: JSX.Element; name: string };

function IconBadge({ item }: { item: IconItem }) {
    return (
        <div className="flex flex-col items-center w-16">
            <div className="text-4xl">{item.icon}</div>
            <span className="text-xs mt-1">{item.name}</span>
        </div>
    );
}

export default function Skills() {
    const frontend: IconItem[] = [
        { icon: <FaHtml5 className="text-orange-500" />, name: "HTML" },
        { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS" },
        { icon: <FaJs className="text-yellow-400" />, name: "JavaScript" },
        { icon: <SiTypescript className="text-blue-600" />, name: "TypeScript" },
        { icon: <FaReact className="text-cyan-400" />, name: "React" },
        { icon: <SiNextdotjs className="text-neutral-900" />, name: "Next.js" },
        { icon: <SiTailwindcss className="text-sky-400" />, name: "Tailwind CSS" },
    ];

    const backend: IconItem[] = [
        { icon: <FaNodeJs className="text-green-600" />, name: "Node.js" },
        { icon: <SiExpress className="text-neutral-800" />, name: "Express" },
        { icon: <SiPostgresql className="text-sky-700" />, name: "PostgreSQL" },
        { icon: <SiPrisma className="text-gray-500" />, name: "Prisma" },
        { icon: <SiRedis className="text-red-500" />, name: "Redis" },
        { icon: <SiMysql className="text-blue-700" />, name: "MySQL" },
        { icon: <SiSequelize className="text-indigo-500" />, name: "Sequelize" },
        { icon: <SiJsonwebtokens className="text-emerald-700" />, name: "JWT / OAuth2" },
    ];

    const blockchain: IconItem[] = [
        { icon: <SiSolidity className="text-neutral-800" />, name: "Solidity" },
        { icon: <SiRuff className="text-neutral-700" />, name: "Truffle" },
        { icon: <SiWeb3Dotjs className="text-yellow-500" />, name: "Web3.js" },
        { icon: <SiIpfs className="text-teal-500" />, name: "IPFS" },
    ];

    const tools: IconItem[] = [
        { icon: <SiVercel className="text-neutral-900" />, name: "Vercel" },
        { icon: <FaAws className="text-orange-400" />, name: "AWS" },
        { icon: <FaGitAlt className="text-orange-500" />, name: "Git" },
        { icon: <FaGithub className="text-neutral-800" />, name: "GitHub" },
        { icon: <SiPostman className="text-orange-600" />, name: "Postman" },
    ];

    const groups = [
        { title: "Frontend", items: frontend },
        { title: "Backend", items: backend },
        { title: "Blockchain", items: blockchain },
        { title: "DevOps & Tools", items: tools },
    ];

    return (
        <section className="pt-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight font-sans mb-8">SKILLS</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {groups.map((g) => (
                    <div key={g.title} className="rounded-2xl border border-gray-200 p-5">
                        <h3 className="mb-4 text-sm font-bold text-gray-600 tracking-wide">{g.title}</h3>
                        <div className="flex flex-wrap gap-6">
                            {g.items.map((it) => (
                                <IconBadge key={g.title + it.name} item={it} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
