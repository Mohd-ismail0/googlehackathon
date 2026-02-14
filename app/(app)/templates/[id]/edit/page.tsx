"use client";

import { useParams } from "next/navigation";
import { CreateTemplateWizard } from "@/components/templates/create-template-wizard";

export default function EditTemplatePage() {
  const params = useParams();
  // TODO: fetch template by params.id and pass to wizard for edit mode
  return <CreateTemplateWizard />;
}
