import ProjectCard from "@/components/projectCard";
import { projects } from "@/components/projectsData";

export default function Projects() {
    return (
        <section>
            <h2 className="text-2xl font-semibold tracking-tight font-sans mb-10">PROJECTS</h2>
            <div className="flex flex-col space-y-16">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    );
}


