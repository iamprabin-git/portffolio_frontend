"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiBookOpen, FiBriefcase, FiInfo, FiLayers, FiMail, FiTrendingUp } from "react-icons/fi";
import { AdminImageField } from "@/components/admin/AdminImageField";
import { AdminMultiImagePicker } from "@/components/admin/AdminMultiImagePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteContent } from "@/lib/types";
import { cn } from "@/lib/utils";

const nativeSelectClass = cn(
  "h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm text-foreground outline-none",
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
);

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

type EditViewProps = {
  activeSection: PanelSection;
  content: EditableContent;
  setContent: React.Dispatch<React.SetStateAction<EditableContent | null>>;
  selectedProjectIndex: number;
  setSelectedProjectIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedBlogIndex: number;
  setSelectedBlogIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedSocialIndex: number;
  setSelectedSocialIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedInquiryIndex: number;
  setSelectedInquiryIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedExperienceIndex: number;
  setSelectedExperienceIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedSkillIndex: number;
  setSelectedSkillIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedServiceIndex: number;
  setSelectedServiceIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedSponsorIndex: number;
  setSelectedSponsorIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedCrmRecordIndex: number;
  setSelectedCrmRecordIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedReviewIndex: number;
  setSelectedReviewIndex: React.Dispatch<React.SetStateAction<number>>;
  inquiries: SiteContent["inquiries"];
  setInquiries: React.Dispatch<React.SetStateAction<SiteContent["inquiries"]>>;
};

export default function EditView({
  activeSection,
  content,
  setContent,
  selectedProjectIndex,
  setSelectedProjectIndex,
  selectedBlogIndex,
  setSelectedBlogIndex,
  selectedSocialIndex,
  setSelectedSocialIndex,
  selectedInquiryIndex,
  setSelectedInquiryIndex,
  selectedExperienceIndex,
  setSelectedExperienceIndex,
  selectedSkillIndex,
  setSelectedSkillIndex,
  selectedServiceIndex,
  setSelectedServiceIndex,
  selectedSponsorIndex,
  setSelectedSponsorIndex,
  selectedCrmRecordIndex,
  setSelectedCrmRecordIndex,
  selectedReviewIndex,
  setSelectedReviewIndex,
  inquiries,
  setInquiries,
}: EditViewProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } =
    useForm<Record<string, string>>();

  useEffect(() => {
    if (activeSection === "personal") {
      reset({
        logoUrl: content.profile.logoUrl || "",
        iconUrl: content.profile.iconUrl || "",
        heroImageUrl: content.profile.heroImageUrl || "",
        name: content.profile.name,
        title: content.profile.title,
        bio: content.profile.bio,
        cvUrl: content.profile.cvUrl || "",
        whatsappUrl: content.profile.whatsappUrl || "",
      });
      return;
    }
    if (activeSection === "about") {
      reset({
        aboutImageUrl: content.profile.aboutImageUrl || "",
        aboutImages: (content.profile.aboutImages ?? []).join("\n"),
        aboutText: content.profile.aboutText || "",
      });
      return;
    }
    if (activeSection === "contact") {
      reset({
        email: content.profile.email,
        phone: content.profile.phone,
        location: content.profile.location,
      });
      return;
    }
    if (activeSection === "social") {
      const currentSocial = content.socialLinks[selectedSocialIndex] || { label: "", url: "" };
      reset({
        socialLabel: currentSocial.label,
        socialUrl: currentSocial.url,
      });
      return;
    }
    if (activeSection === "projects") {
      const project = content.projects[selectedProjectIndex];
      reset({
        title: project?.title || "",
        description: project?.description || "",
        techStack: project?.techStack || "",
        link: project?.link || "",
        imageUrl: project?.imageUrl || "",
      });
      return;
    }
    if (activeSection === "blogs") {
      const blog = content.blogs[selectedBlogIndex];
      reset({
        title: blog?.title || "",
        excerpt: blog?.excerpt || "",
        content: blog?.content || "",
        publishedAt: blog?.publishedAt || "",
        coverImageUrl: blog?.coverImageUrl || "",
        images: (blog?.images ?? []).join("\n"),
      });
      return;
    }

    if (activeSection === "experiences") {
      const exp = content.experiences[selectedExperienceIndex];
      reset({
        year: exp?.year || "",
        expTitle: exp?.title || "",
        company: exp?.company || "",
        expDescription: exp?.description || "",
      });
      return;
    }

    if (activeSection === "skills") {
      const sk = content.skills[selectedSkillIndex];
      reset({
        skillName: sk?.name || "",
        percent: sk != null ? String(sk.percent) : "",
      });
      return;
    }

    if (activeSection === "services") {
      const svc = content.services[selectedServiceIndex];
      reset({
        svcTitle: svc?.title || "",
        svcDescription: svc?.description || "",
      });
      return;
    }

    if (activeSection === "sponsors") {
      const sp = content.sponsors[selectedSponsorIndex];
      reset({
        sponsorName: sp?.name || "",
        sponsorUrl: sp?.url || "",
        sponsorLogoUrl: sp?.logoUrl || "",
      });
      return;
    }

    if (activeSection === "inquiries") {
      const inquiry = inquiries[selectedInquiryIndex];
      reset({
        inquiryName: inquiry?.name || "",
        inquiryEmail: inquiry?.email || "",
        inquiryMessage: inquiry?.message || "",
      });
      return;
    }

    if (activeSection === "reviews") {
      const review = content.reviews[selectedReviewIndex];
      reset({
        reviewName: review?.name || "",
        reviewRole: review?.role || "",
        reviewMessage: review?.message || "",
      });
      return;
    }

    if (activeSection === "crm") {
      const crmRecord = content.crmRecords[selectedCrmRecordIndex];
      reset({
        leadName: crmRecord?.leadName || "",
        company: crmRecord?.company || "",
        email: crmRecord?.email || "",
        phone: crmRecord?.phone || "",
        service: crmRecord?.service || "",
        stage: crmRecord?.stage || "lead",
        priority: crmRecord?.priority || "medium",
        estimatedValue: crmRecord != null ? String(crmRecord.estimatedValue) : "",
        owner: crmRecord?.owner || "",
        nextFollowUp: crmRecord?.nextFollowUp || "",
        lastContactedAt: crmRecord?.lastContactedAt || "",
        tags: crmRecord?.tags || "",
        notes: crmRecord?.notes || "",
      });
    }
  }, [
    activeSection,
    content,
    inquiries,
    reset,
    selectedBlogIndex,
    selectedExperienceIndex,
    selectedInquiryIndex,
    selectedProjectIndex,
    selectedServiceIndex,
    selectedSkillIndex,
    selectedSocialIndex,
    selectedSponsorIndex,
    selectedCrmRecordIndex,
    selectedReviewIndex,
  ]);

  const onSubmit = async (data: Record<string, string>) => {
    setLoading(true);

    if (activeSection === "personal") {
      setContent({
        ...content,
        profile: {
          ...content.profile,
          logoUrl: data.logoUrl || "",
          iconUrl: data.iconUrl || "",
          heroImageUrl: data.heroImageUrl || "",
          name: data.name || "",
          title: data.title || "",
          bio: data.bio || "",
          cvUrl: data.cvUrl || "",
          whatsappUrl: data.whatsappUrl || "",
        },
      });
      setLoading(false);
      return;
    }

    if (activeSection === "about") {
      setContent({
        ...content,
        profile: {
          ...content.profile,
          aboutImageUrl: data.aboutImageUrl || "",
          aboutImages: parseImageList(data.aboutImages),
          aboutText: data.aboutText || "",
        },
      });
      setLoading(false);
      return;
    }

    if (activeSection === "contact") {
      setContent({
        ...content,
        profile: {
          ...content.profile,
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
        },
      });
      setLoading(false);
      return;
    }

    if (activeSection === "social") {
      const nextSocial = [...content.socialLinks];
      if (nextSocial[selectedSocialIndex]) {
        nextSocial[selectedSocialIndex] = {
          ...nextSocial[selectedSocialIndex],
          label: data.socialLabel || "",
          url: data.socialUrl || "",
        };
      }
      setContent({
        ...content,
        socialLinks: nextSocial,
      });
      setLoading(false);
      return;
    }

    if (activeSection === "projects") {
      const next = [...content.projects];
      if (next[selectedProjectIndex]) {
        next[selectedProjectIndex] = {
          ...next[selectedProjectIndex],
          title: data.title || "",
          description: data.description || "",
          techStack: data.techStack || "",
          link: data.link || "",
          imageUrl: data.imageUrl || "",
        };
      }
      setContent({ ...content, projects: next });
      setLoading(false);
      return;
    }

    if (activeSection === "blogs") {
      const next = [...content.blogs];
      if (next[selectedBlogIndex]) {
        next[selectedBlogIndex] = {
          ...next[selectedBlogIndex],
          title: data.title || "",
          excerpt: data.excerpt || "",
          content: data.content || "",
          publishedAt: data.publishedAt || "",
          coverImageUrl: data.coverImageUrl || "",
          images: parseImageList(data.images),
        };
      }
      setContent({ ...content, blogs: next });
      setLoading(false);
      return;
    }

    if (activeSection === "experiences") {
      const next = [...content.experiences];
      if (next[selectedExperienceIndex]) {
        next[selectedExperienceIndex] = {
          ...next[selectedExperienceIndex],
          year: data.year || "",
          title: data.expTitle || "",
          company: data.company || "",
          description: data.expDescription || "",
        };
      }
      setContent({ ...content, experiences: next });
      setLoading(false);
      return;
    }

    if (activeSection === "skills") {
      const next = [...content.skills];
      const percent = Math.min(100, Math.max(0, Number.parseInt(data.percent || "0", 10) || 0));
      if (next[selectedSkillIndex]) {
        next[selectedSkillIndex] = {
          ...next[selectedSkillIndex],
          name: data.skillName || "",
          percent,
        };
      }
      setContent({ ...content, skills: next });
      setLoading(false);
      return;
    }

    if (activeSection === "services") {
      const next = [...content.services];
      if (next[selectedServiceIndex]) {
        next[selectedServiceIndex] = {
          ...next[selectedServiceIndex],
          title: data.svcTitle || "",
          description: data.svcDescription || "",
        };
      }
      setContent({ ...content, services: next });
      setLoading(false);
      return;
    }

    if (activeSection === "sponsors") {
      const next = [...content.sponsors];
      if (next[selectedSponsorIndex]) {
        next[selectedSponsorIndex] = {
          ...next[selectedSponsorIndex],
          name: data.sponsorName || "",
          url: data.sponsorUrl || "",
          logoUrl: data.sponsorLogoUrl || "",
        };
      }
      setContent({ ...content, sponsors: next });
      setLoading(false);
      return;
    }

    if (activeSection === "crm") {
      const next = [...content.crmRecords];
      const estimatedValue = Number.parseFloat(data.estimatedValue || "0") || 0;
      if (next[selectedCrmRecordIndex]) {
        next[selectedCrmRecordIndex] = {
          ...next[selectedCrmRecordIndex],
          leadName: data.leadName || "",
          company: data.company || "",
          email: data.email || "",
          phone: data.phone || "",
          service: data.service || "",
          stage: (data.stage as "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost") || "lead",
          priority: (data.priority as "low" | "medium" | "high") || "medium",
          estimatedValue,
          owner: data.owner || "",
          nextFollowUp: data.nextFollowUp || "",
          lastContactedAt: data.lastContactedAt || "",
          tags: data.tags || "",
          notes: data.notes || "",
        };
      }
      setContent({ ...content, crmRecords: next });
      setLoading(false);
      return;
    }

    if (activeSection === "reviews") {
      const next = [...content.reviews];
      if (next[selectedReviewIndex]) {
        next[selectedReviewIndex] = {
          ...next[selectedReviewIndex],
          name: data.reviewName || "",
          role: data.reviewRole || "",
          message: data.reviewMessage || "",
        };
      }
      setContent({ ...content, reviews: next });
      setLoading(false);
      return;
    }

    const nextInquiry = [...inquiries];
    if (nextInquiry[selectedInquiryIndex]) {
      nextInquiry[selectedInquiryIndex] = {
        ...nextInquiry[selectedInquiryIndex],
        name: data.inquiryName || "",
        email: data.inquiryEmail || "",
        message: data.inquiryMessage || "",
      };
      setInquiries(nextInquiry);
    }
    setLoading(false);
  };

  if (activeSection === "personal") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiInfo /> Edit Personal Details
        </h2>
        <AdminImageField
          name="logoUrl"
          label="Logo image"
          register={register}
          setValue={setValue}
          watch={watch}
          allowManualUrl={false}
        />
        <AdminImageField
          name="iconUrl"
          label="Icon image"
          register={register}
          setValue={setValue}
          watch={watch}
          allowManualUrl={false}
        />
        <AdminImageField
          name="heroImageUrl"
          label="Hero image"
          register={register}
          setValue={setValue}
          watch={watch}
          allowManualUrl={false}
        />
        <AdminImageField
          name="aboutImageUrl"
          label="About primary image"
          register={register}
          setValue={setValue}
          watch={watch}
          allowManualUrl={false}
        />
        <AdminMultiImagePicker
          name="aboutImages"
          label="About gallery images"
          register={register}
          setValue={setValue}
          watch={watch}
        />
        <Input
          {...register("name", { required: "Name is required" })}
          placeholder="Full name"
        />
        {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
        <Input {...register("title")} placeholder="Professional title" />
        <Textarea {...register("bio")} rows={3} placeholder="Hero tagline (short)" />
        <Input {...register("cvUrl")} placeholder="CV file URL (PDF)" />
        <Input {...register("whatsappUrl")} placeholder="WhatsApp link (https://wa.me/...)" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "about") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiInfo /> Edit About Section
        </h2>
        <AdminImageField
          name="aboutImageUrl"
          label="About primary image"
          register={register}
          setValue={setValue}
          watch={watch}
          allowManualUrl={false}
        />
        <AdminMultiImagePicker
          name="aboutImages"
          label="About gallery images"
          register={register}
          setValue={setValue}
          watch={watch}
        />
        <Textarea {...register("aboutText")} rows={6} placeholder="About me (longer section)" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "contact") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiMail /> Edit Contact Details
        </h2>
        <Input {...register("email")} placeholder="Email" />
        <Input {...register("phone")} placeholder="Phone" />
        <Input {...register("location")} placeholder="Location" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "social") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiMail /> Edit Social Links
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedSocialIndex}
          onChange={(e) => setSelectedSocialIndex(Number(e.target.value))}
        >
          {content.socialLinks.map((item, index) => (
            <option key={`${item.label}-${index}`} value={index}>
              {item.label || `Social ${index + 1}`}
            </option>
          ))}
        </select>
        {content.socialLinks[selectedSocialIndex] ? (
          <>
            <Input {...register("socialLabel")} placeholder="Social label" />
            <Input {...register("socialUrl")} placeholder="Social URL" />
          </>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "projects") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> Edit Projects
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedProjectIndex}
          onChange={(e) => setSelectedProjectIndex(Number(e.target.value))}
        >
          {content.projects.map((project, index) => (
            <option key={project.id} value={index}>
              {project.title || `Project ${index + 1}`}
            </option>
          ))}
        </select>
        {content.projects[selectedProjectIndex] ? (
          <div className="space-y-2">
            <Input {...register("title", { required: "Title is required" })} placeholder="Project title" />
            {errors.title ? <p className="text-xs text-destructive">{errors.title.message}</p> : null}
            <Textarea {...register("description")} rows={3} placeholder="Project description" />
            <Input {...register("techStack")} placeholder="Tech stack" />
            <Input {...register("link")} placeholder="Link" />
            <AdminImageField name="imageUrl" label="Project image" register={register} setValue={setValue} watch={watch} />
          </div>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "experiences") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> Edit Experience
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedExperienceIndex}
          onChange={(e) => setSelectedExperienceIndex(Number(e.target.value))}
        >
          {content.experiences.map((exp, index) => (
            <option key={exp.id} value={index}>
              {exp.year} — {exp.title}
            </option>
          ))}
        </select>
        <Input {...register("year")} placeholder="Year" />
        <Input {...register("expTitle")} placeholder="Title" />
        <Input {...register("company")} placeholder="Company" />
        <Textarea {...register("expDescription")} placeholder="Description" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "skills") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiTrendingUp /> Edit Skill
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedSkillIndex}
          onChange={(e) => setSelectedSkillIndex(Number(e.target.value))}
        >
          {content.skills.map((sk, index) => (
            <option key={sk.id} value={index}>
              {sk.name}
            </option>
          ))}
        </select>
        <Input {...register("skillName")} placeholder="Skill name" />
        <Input {...register("percent")} placeholder="0–100" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "services") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiLayers /> Edit Service
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedServiceIndex}
          onChange={(e) => setSelectedServiceIndex(Number(e.target.value))}
        >
          {content.services.map((svc, index) => (
            <option key={svc.id} value={index}>
              {svc.title}
            </option>
          ))}
        </select>
        <Input {...register("svcTitle")} placeholder="Title" />
        <Textarea {...register("svcDescription")} placeholder="Description" />
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "sponsors") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 text-lg font-semibold">Edit sponsor</h2>
        <select
          className={nativeSelectClass}
          value={selectedSponsorIndex}
          onChange={(e) => setSelectedSponsorIndex(Number(e.target.value))}
        >
          {content.sponsors.map((sp, index) => (
            <option key={sp.id} value={index}>
              {sp.name || `Sponsor ${index + 1}`}
            </option>
          ))}
        </select>
        {content.sponsors[selectedSponsorIndex] ? (
          <div className="space-y-2">
            <Input {...register("sponsorName", { required: "Name is required" })} placeholder="Sponsor name" />
            {errors.sponsorName ? <p className="text-xs text-destructive">{errors.sponsorName.message}</p> : null}
            <Input {...register("sponsorUrl")} placeholder="Website URL" />
            <AdminImageField
              name="sponsorLogoUrl"
              label="Sponsor logo"
              register={register}
              setValue={setValue}
              watch={watch}
            />
          </div>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "blogs") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiBookOpen /> Edit Blogs
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedBlogIndex}
          onChange={(e) => setSelectedBlogIndex(Number(e.target.value))}
        >
          {content.blogs.map((blog, index) => (
            <option key={blog.id} value={index}>
              {blog.title || `Blog ${index + 1}`}
            </option>
          ))}
        </select>
        {content.blogs[selectedBlogIndex] ? (
          <div className="space-y-2">
            <Input {...register("title", { required: "Title is required" })} placeholder="Title" />
            {errors.title ? <p className="text-xs text-destructive">{errors.title.message}</p> : null}
            <Textarea {...register("excerpt")} rows={2} placeholder="Excerpt" />
            <Textarea {...register("content")} rows={5} placeholder="Content" />
            <Input {...register("publishedAt")} placeholder="Published date" />
            <AdminImageField
              name="coverImageUrl"
              label="Cover image"
              register={register}
              setValue={setValue}
              watch={watch}
            />
            <AdminMultiImagePicker
              name="images"
              label="Additional Images"
              register={register}
              setValue={setValue}
              watch={watch}
            />
          </div>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "crm") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> Edit CRM Record
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedCrmRecordIndex}
          onChange={(e) => setSelectedCrmRecordIndex(Number(e.target.value))}
        >
          {content.crmRecords.map((record, index) => (
            <option key={record.id} value={index}>
              {record.leadName || `Lead ${index + 1}`} - {record.stage}
            </option>
          ))}
        </select>
        {content.crmRecords[selectedCrmRecordIndex] ? (
          <div className="space-y-2">
            <Input {...register("leadName", { required: "Lead name is required" })} placeholder="Lead name" />
            {errors.leadName ? <p className="text-xs text-destructive">{errors.leadName.message}</p> : null}
            <Input {...register("company")} placeholder="Company" />
            <Input {...register("email", { required: "Email is required" })} placeholder="Email" />
            {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
            <Input {...register("phone")} placeholder="Phone" />
            <Input {...register("service", { required: "Service is required" })} placeholder="Service" />
            {errors.service ? <p className="text-xs text-destructive">{errors.service.message}</p> : null}
            <Input {...register("stage")} placeholder="lead / qualified / proposal / negotiation / won / lost" />
            <Input {...register("priority")} placeholder="low / medium / high" />
            <Input {...register("estimatedValue")} placeholder="Estimated value" />
            <Input {...register("owner")} placeholder="Owner" />
            <Input {...register("nextFollowUp")} placeholder="Next follow-up (YYYY-MM-DD)" />
            <Input {...register("lastContactedAt")} placeholder="Last contacted (YYYY-MM-DD)" />
            <Input {...register("tags")} placeholder="Tags" />
            <Textarea {...register("notes")} rows={4} placeholder="Follow-up notes" />
          </div>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  if (activeSection === "reviews") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
        <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold">
          <FiMail /> Edit Review
        </h2>
        <select
          className={nativeSelectClass}
          value={selectedReviewIndex}
          onChange={(e) => setSelectedReviewIndex(Number(e.target.value))}
        >
          {content.reviews.map((review, index) => (
            <option key={review.id} value={index}>
              {review.name || `Review ${index + 1}`}
            </option>
          ))}
        </select>
        {content.reviews[selectedReviewIndex] ? (
          <div className="space-y-2">
            <Input {...register("reviewName", { required: "Name is required" })} placeholder="Reviewer name" />
            {errors.reviewName ? <p className="text-xs text-destructive">{errors.reviewName.message}</p> : null}
            <Input {...register("reviewRole")} placeholder="Role / designation" />
            <Textarea {...register("reviewMessage", { required: "Message is required" })} rows={4} placeholder="Review message" />
            {errors.reviewMessage ? <p className="text-xs text-destructive">{errors.reviewMessage.message}</p> : null}
          </div>
        ) : null}
        <Button disabled={loading} type="submit" className="w-full sm:w-auto">
          {loading ? "Updating..." : "Update"}
        </Button>
      </form>
    );
  }

  const selectedInquiry = inquiries[selectedInquiryIndex];
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-3">
      <h2 className="text-lg font-semibold">Edit Inquiry</h2>
      <select
        className={nativeSelectClass}
        value={selectedInquiryIndex}
        onChange={(e) => setSelectedInquiryIndex(Number(e.target.value))}
      >
        {inquiries.map((inquiry, index) => (
          <option key={inquiry.id} value={index}>
            {inquiry.name} ({inquiry.email})
          </option>
        ))}
      </select>
      {selectedInquiry ? (
        <>
          <Input {...register("inquiryName", { required: "Name is required" })} placeholder="Name" />
          <Input {...register("inquiryEmail", { required: "Email is required" })} placeholder="Email" />
          <Textarea {...register("inquiryMessage", { required: "Message is required" })} placeholder="Message" />
          <Button disabled={loading} type="submit" className="w-full sm:w-auto">
            {loading ? "Updating..." : "Update"}
          </Button>
        </>
      ) : (
        <p>No inquiries available.</p>
      )}
    </form>
  );
}
