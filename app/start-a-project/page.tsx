import type { Metadata } from "next";
import ProjectForm from "@/components/start-a-project/ProjectForm";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us about your business and what you need in four short steps. We reply within three working days.",
};

export default function StartAProjectPage() {
  return <ProjectForm />;
}
