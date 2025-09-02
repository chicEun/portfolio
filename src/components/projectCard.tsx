'use client';

import Image from "next/image";
import { FaGithub, FaLink } from "react-icons/fa";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Project = {
    title: string;
    period: string;
    githubUrl: string;
    liveUrl?: string;
    iconSrc: string;
    description: string;
    badge: string[];
    role?: string;
    responsibility?: string[];
    solutions?: string[];
};


function getBadgeStyle() {
    return "text-sm text-gray-600";
}


export default function ProjectCard({ project }: { project: Project }) {
    const [showSolutions, setShowSolutions] = useState(false);

    return (
        <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold text-green-700 ">
                {project.title}
            </h3>

            {/* 기존 카드 내용 */}
            <div className="flex flex-col md:flex-row gap-8 p-6 rounded-lg bg-white">
                {/* 이미지 영역 */}
                <div className="md:w-1/3 w-full overflow-hidden rounded-lg">
                    <Image
                        src={project.iconSrc}
                        alt={project.title}
                        width={500}
                        height={300}
                        className="rounded-lg object-cover"
                        style={{
                            objectFit: project.title.includes("NULOOK") ? "contain" : "cover",
                            backgroundColor: project.title.includes("NULOOK")
                                ? "#fff"
                                : "transparent",
                        }}
                    />
                    <p className="text-sm text-gray-500 font-semibold text-center mt-5">
                        {project.period}
                    </p>
                    <div className="flex items-center gap-4 mt-4 mr-8 justify-end">
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-700 hover:underline"
                        >
                            <FaGithub size={23} />
                        </a>
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-green-700 hover:underline"
                            >
                                <FaLink size={22} />
                            </a>
                        )}
                    </div>
                </div>

                {/* 텍스트 영역 */}
                <div className="flex-1 space-y-4">
                    <p className="text-2sm text-gray-800 bg-emerald-50 p-4 rounded-lg whitespace-pre-line leading-relaxed">
                        {project.description}
                    </p>
                    <div className="flex flex-wrap  text-2sm font-bold gap-x-2 gap-y-1">
                        {project.badge.map((tech, idx) => (
                            <span key={idx} className={getBadgeStyle()}>
                                #{tech}
                            </span>
                        ))}
                    </div>


                    {/* 역할 */}
                    {project.role && (
                        <div className="text-sm text-gray-700 leading-relaxed mt-2">
                            <span className="font-semibold text-green-700">Role:</span>
                            <span className="ml-1">{project.role}</span>
                        </div>
                    )}

                    {/* 책임 */}
                    {project.responsibility && project.responsibility.length > 0 && (
                        <div className="mt-4">
                            <p className="text-3sm font-semibold text-gray-700 leading-relaxed mb-1">
                                Responsibility:
                            </p>
                            <ul className="list-disc list-inside text-2sm text-gray-700 leading-relaxed space-y-1 mt-3">
                                {project.responsibility.map((responsibility, idx) => (
                                    <li key={idx}>{responsibility}</li>
                                ))}
                            </ul>

                            {/* 토글 버튼 */}
                            {project.solutions && project.solutions.length > 0 && (
                                <>
                                    <button
                                        className="mt-2 font-semibold text-green-700 text-sm hover:underline"
                                        onClick={() => setShowSolutions(!showSolutions)}
                                    >
                                        {showSolutions ? " ▲ ???? " : "  ▼ "}
                                    </button>

                                    <AnimatePresence>
                                        {showSolutions && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="mt-2 bg-gray-50 p-3 rounded-lg text-sm text-gray-600 space-y-2">
                                                    {project.solutions.map((solution, idx) => (
                                                        <p key={idx}>{solution}</p>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
