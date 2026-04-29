"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Plus } from "lucide-react";
import { FiBookOpen, FiBriefcase, FiLayers, FiMail, FiTrendingUp } from "react-icons/fi";
import { AdminImageField } from "@/components/admin/AdminImageField";
import { AdminMultiImagePicker } from "@/components/admin/AdminMultiImagePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SiteContent } from "@/lib/types";

type PanelSection =
  | "personal"
  | "about"
  | "contact"
  | "social"
  | "projects"
  | "blogs"
  | "experiences"
  | "skills"
  | "services"
  | "sponsors"
  | "crm"
  | "reviews"
  | "inquiries";
type EditableContent = Omit<SiteContent, "inquiries">;

function parseImageList(value: string | undefined): string[] {
  return (value ?? "")
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

type CreateViewProps = {
  activeSection: PanelSection;
  content: EditableContent;
  setContent: React.Dispatch<React.SetStateAction<EditableContent | null>>;
  onCreated?: () => void;
};

export default function CreateView({ activeSection, content, setContent, onCreated }: CreateViewProps) {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Record<string, string>>();

  function onSubmit(form: Record<string, string>) {
    setLoading(true);
    if (activeSection === "projects") {
      setContent({
        ...content,
        projects: [
          ...content.projects,
          {
            id: `project-${Date.now()}`,
            title: form.title || "",
            description: form.description || "",
            techStack: form.techStack || "",
            link: form.link || "",
            imageUrl: form.imageUrl || "",
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "blogs") {
      setContent({
        ...content,
        blogs: [
          ...content.blogs,
          {
            id: `blog-${Date.now()}`,
            title: form.title || "",
            excerpt: form.excerpt || "",
            content: form.content || "",
            publishedAt: form.publishedAt || new Date().toISOString().slice(0, 10),
            coverImageUrl: form.coverImageUrl || "",
            images: parseImageList(form.images),
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "social") {
      setContent({
        ...content,
        socialLinks: [...content.socialLinks, { label: form.label || "", url: form.url || "" }],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "experiences") {
      setContent({
        ...content,
        experiences: [
          ...content.experiences,
          {
            id: `exp-${Date.now()}`,
            year: form.year || "",
            title: form.title || "",
            company: form.company || "",
            description: form.description || "",
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "skills") {
      const percent = Math.min(100, Math.max(0, Number.parseInt(form.percent || "0", 10) || 0));
      setContent({
        ...content,
        skills: [
          ...content.skills,
          {
            id: `sk-${Date.now()}`,
            name: form.name || "",
            percent,
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "services") {
      setContent({
        ...content,
        services: [
          ...content.services,
          {
            id: `svc-${Date.now()}`,
            title: form.title || "",
            description: form.description || "",
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "sponsors") {
      setContent({
        ...content,
        sponsors: [
          ...content.sponsors,
          {
            id: `sp-${Date.now()}`,
            name: form.sponsorName || "",
            url: form.sponsorUrl || "",
            logoUrl: form.sponsorLogoUrl || "",
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    if (activeSection === "crm") {
      setContent({
        ...content,
        crmRecords: [
          ...content.crmRecords,
          {
            id: `crm-${Date.now()}`,
            leadName: form.leadName || "",
            company: form.company || "",
            email: form.email || "",
            phone: form.phone || "",
            service: form.service || "",
            stage: (form.stage as "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost") || "lead",
            priority: (form.priority as "low" | "medium" | "high") || "medium",
            estimatedValue: Number.parseFloat(form.estimatedValue || "0") || 0,
            owner: form.owner || "",
            nextFollowUp: form.nextFollowUp || "",
            lastContactedAt: form.lastContactedAt || "",
            tags: form.tags || "",
            notes: form.notes || "",
          },
        ],
      });
      reset();
      setLoading(false);
      onCreated?.();
      return;
    }

    setLoading(false);
  }

  const showCreateSubmit = [
    "projects",
    "blogs",
    "social",
    "experiences",
    "skills",
    "services",
    "sponsors",
    "crm",
  ].includes(activeSection);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-4">
      {activeSection === "projects" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiBriefcase /> Create project
          </h2>
          <div>
            <Label className="mb-1 block">Title</Label>
            <Input
              {...register("title", { required: "Title is required" })}
              placeholder="Project title"
            />
            {errors.title ? <p className="mt-1 text-xs text-destructive">{errors.title.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Description</Label>
            <Textarea
              {...register("description", { required: "Description is required" })}
              placeholder="Project description"
            />
            {errors.description ? <p className="mt-1 text-xs text-destructive">{errors.description.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Tech Stack</Label>
            <Input {...register("techStack")} placeholder="React, Next.js" />
          </div>
          <div>
            <Label className="mb-1 block">Project URL</Label>
            <Input {...register("link")} placeholder="https://..." />
          </div>
          <AdminImageField name="imageUrl" label="Project image" register={register} setValue={setValue} watch={watch} />
        </>
      ) : null}

      {activeSection === "blogs" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiBookOpen /> Create blog
          </h2>
          <div>
            <Label className="mb-1 block">Title</Label>
            <Input
              {...register("title", { required: "Title is required" })}
              placeholder="Blog title"
            />
            {errors.title ? <p className="mt-1 text-xs text-destructive">{errors.title.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Excerpt</Label>
            <Textarea
              {...register("excerpt", { required: "Excerpt is required" })}
              placeholder="Short summary"
            />
            {errors.excerpt ? <p className="mt-1 text-xs text-destructive">{errors.excerpt.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Content</Label>
            <Textarea {...register("content")} placeholder="Full content" />
          </div>
          <div>
            <Label className="mb-1 block">Published Date</Label>
            <Input {...register("publishedAt")} placeholder="YYYY-MM-DD" />
          </div>
          <div>
            <Label className="mb-1 block">Cover Image URL</Label>
            <Input {...register("coverImageUrl")} placeholder="https://..." />
          </div>
          <AdminMultiImagePicker
            name="images"
            label="Additional Images"
            register={register}
            setValue={setValue}
            watch={watch}
          />
        </>
      ) : null}

      {activeSection === "experiences" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiBriefcase /> Create experience
          </h2>
          <div>
            <Label className="mb-1 block">Year</Label>
            <Input {...register("year", { required: "Year is required" })} placeholder="2025" />
            {errors.year ? <p className="mt-1 text-xs text-destructive">{errors.year.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Title</Label>
            <Input {...register("title", { required: "Title is required" })} placeholder="Role title" />
            {errors.title ? <p className="mt-1 text-xs text-destructive">{errors.title.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Company</Label>
            <Input {...register("company", { required: "Company is required" })} placeholder="Company name" />
            {errors.company ? <p className="mt-1 text-xs text-destructive">{errors.company.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Description</Label>
            <Textarea {...register("description")} placeholder="What you did" />
          </div>
        </>
      ) : null}

      {activeSection === "skills" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiTrendingUp /> Create skill
          </h2>
          <div>
            <Label className="mb-1 block">Skill name</Label>
            <Input {...register("name", { required: "Name is required" })} placeholder="React" />
            {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Percent (0–100)</Label>
            <Input {...register("percent", { required: "Percent is required" })} placeholder="80" />
            {errors.percent ? <p className="mt-1 text-xs text-destructive">{errors.percent.message}</p> : null}
          </div>
        </>
      ) : null}

      {activeSection === "services" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiLayers /> Create service
          </h2>
          <div>
            <Label className="mb-1 block">Title</Label>
            <Input {...register("title", { required: "Title is required" })} placeholder="Web Development" />
            {errors.title ? <p className="mt-1 text-xs text-destructive">{errors.title.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Description</Label>
            <Textarea {...register("description", { required: "Description is required" })} placeholder="Short description" />
            {errors.description ? <p className="mt-1 text-xs text-destructive">{errors.description.message}</p> : null}
          </div>
        </>
      ) : null}

      {activeSection === "sponsors" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            Add sponsor
          </h2>
          <div>
            <Label className="mb-1 block">Name</Label>
            <Input {...register("sponsorName", { required: "Name is required" })} placeholder="Company or brand" />
            {errors.sponsorName ? <p className="mt-1 text-xs text-destructive">{errors.sponsorName.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Website URL</Label>
            <Input {...register("sponsorUrl")} placeholder="https://..." />
          </div>
          <AdminImageField
            name="sponsorLogoUrl"
            label="Sponsor logo"
            register={register}
            setValue={setValue}
            watch={watch}
          />
        </>
      ) : null}

      {activeSection === "social" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            <FiMail /> Create social link
          </h2>
          <div>
            <Label className="mb-1 block">Label</Label>
            <Input
              {...register("label", { required: "Label is required" })}
              placeholder="GitHub / LinkedIn"
            />
            {errors.label ? <p className="mt-1 text-xs text-destructive">{errors.label.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">URL</Label>
            <Input
              {...register("url", { required: "URL is required" })}
              placeholder="https://..."
            />
            {errors.url ? <p className="mt-1 text-xs text-destructive">{errors.url.message}</p> : null}
          </div>
        </>
      ) : null}

      {activeSection === "crm" ? (
        <>
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden>
              <Plus className="size-4" />
            </span>
            Create CRM record
          </h2>
          <div>
            <Label className="mb-1 block">Lead name</Label>
            <Input {...register("leadName", { required: "Lead name is required" })} placeholder="Client full name" />
            {errors.leadName ? <p className="mt-1 text-xs text-destructive">{errors.leadName.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Company</Label>
            <Input {...register("company")} placeholder="Company or organization" />
          </div>
          <div>
            <Label className="mb-1 block">Email</Label>
            <Input {...register("email", { required: "Email is required" })} placeholder="client@example.com" />
            {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Phone</Label>
            <Input {...register("phone")} placeholder="+1 000 000 0000" />
          </div>
          <div>
            <Label className="mb-1 block">Service requested</Label>
            <Input {...register("service", { required: "Service is required" })} placeholder="SEO consultation / App development" />
            {errors.service ? <p className="mt-1 text-xs text-destructive">{errors.service.message}</p> : null}
          </div>
          <div>
            <Label className="mb-1 block">Pipeline stage</Label>
            <Input {...register("stage")} placeholder="lead / qualified / proposal / negotiation / won / lost" />
          </div>
          <div>
            <Label className="mb-1 block">Priority</Label>
            <Input {...register("priority")} placeholder="low / medium / high" />
          </div>
          <div>
            <Label className="mb-1 block">Estimated value</Label>
            <Input {...register("estimatedValue")} placeholder="1000" />
          </div>
          <div>
            <Label className="mb-1 block">Owner</Label>
            <Input {...register("owner")} placeholder="Account owner name" />
          </div>
          <div>
            <Label className="mb-1 block">Follow-up date</Label>
            <Input {...register("nextFollowUp")} placeholder="YYYY-MM-DD" />
          </div>
          <div>
            <Label className="mb-1 block">Last contacted</Label>
            <Input {...register("lastContactedAt")} placeholder="YYYY-MM-DD" />
          </div>
          <div>
            <Label className="mb-1 block">Tags</Label>
            <Input {...register("tags")} placeholder="startup, referral, urgent" />
          </div>
          <div>
            <Label className="mb-1 block">Follow-up notes</Label>
            <Textarea {...register("notes")} placeholder="Call summary, budget, next steps..." />
          </div>
        </>
      ) : null}

      {!showCreateSubmit ? (
        <p className="rounded border border-border p-3 text-sm text-muted-foreground">
          Use the + button in the toolbar for sections that support adding items (including sponsors, projects, blogs, and more).
        </p>
      ) : (
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Saving..." : "Save"}
        </Button>
      )}
    </form>
  );
}
