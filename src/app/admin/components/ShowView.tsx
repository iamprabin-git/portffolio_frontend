"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FiAward, FiBookOpen, FiBriefcase, FiInfo, FiLayers, FiMail, FiMessageCircle, FiTrendingUp } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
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

type ShowViewProps = {
  activeSection: PanelSection;
  content: EditableContent;
  inquiries: SiteContent["inquiries"];
  setContent: React.Dispatch<React.SetStateAction<EditableContent | null>>;
  setInquiries: React.Dispatch<React.SetStateAction<SiteContent["inquiries"]>>;
  setAdminView: React.Dispatch<React.SetStateAction<"list" | "create" | "edit">>;
  setSelectedProjectIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedBlogIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedSocialIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedInquiryIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedExperienceIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedSkillIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedServiceIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedSponsorIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedCrmRecordIndex: React.Dispatch<React.SetStateAction<number>>;
  setSelectedReviewIndex: React.Dispatch<React.SetStateAction<number>>;
};

export default function ShowView({
  activeSection,
  content,
  inquiries,
  setContent,
  setInquiries,
  setAdminView,
  setSelectedProjectIndex,
  setSelectedBlogIndex,
  setSelectedSocialIndex,
  setSelectedInquiryIndex,
  setSelectedExperienceIndex,
  setSelectedSkillIndex,
  setSelectedServiceIndex,
  setSelectedSponsorIndex,
  setSelectedCrmRecordIndex,
  setSelectedReviewIndex,
}: ShowViewProps) {
  const [crmStageFilter, setCrmStageFilter] = useState<"all" | SiteContent["crmRecords"][number]["stage"]>("all");
  const [crmPriorityFilter, setCrmPriorityFilter] = useState<"all" | SiteContent["crmRecords"][number]["priority"]>("all");

  const filteredCrmRecords = useMemo(() => {
    return content.crmRecords.filter((record) => {
      const stageOk = crmStageFilter === "all" || record.stage === crmStageFilter;
      const priorityOk = crmPriorityFilter === "all" || record.priority === crmPriorityFilter;
      return stageOk && priorityOk;
    });
  }, [content.crmRecords, crmPriorityFilter, crmStageFilter]);

  const crmKpis = useMemo(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    const today = new Date(now.toISOString().slice(0, 10));

    const pipelineValue = content.crmRecords
      .filter((record) => !["won", "lost"].includes(record.stage))
      .reduce((sum, record) => sum + (Number.isFinite(record.estimatedValue) ? record.estimatedValue : 0), 0);

    const wonThisMonth = content.crmRecords.filter((record) => {
      if (record.stage !== "won" || !record.lastContactedAt) {
        return false;
      }
      const date = new Date(record.lastContactedAt);
      return !Number.isNaN(date.getTime()) && date.getMonth() === month && date.getFullYear() === year;
    }).length;

    const overdueFollowUps = content.crmRecords.filter((record) => {
      if (!record.nextFollowUp || ["won", "lost"].includes(record.stage)) {
        return false;
      }
      const date = new Date(record.nextFollowUp);
      if (Number.isNaN(date.getTime())) {
        return false;
      }
      return date < today;
    }).length;

    return { pipelineValue, wonThisMonth, overdueFollowUps };
  }, [content.crmRecords]);

  if (activeSection === "personal") {
    return (
      <div className="space-y-3 rounded-xl border p-4">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiInfo /> Personal Details
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableBody>
            <TableRow><TableCell className="font-medium">Name</TableCell><TableCell>{content.profile.name}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">Title</TableCell><TableCell>{content.profile.title}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">Bio</TableCell><TableCell>{content.profile.bio}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">CV URL</TableCell><TableCell>{content.profile.cvUrl || "—"}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">WhatsApp</TableCell><TableCell>{content.profile.whatsappUrl || "—"}</TableCell></TableRow>
          </TableBody>
        </Table>
        <Button type="button" variant="outline" size="sm" onClick={() => setAdminView("edit")}>
          Edit
        </Button>
      </div>
    );
  }

  if (activeSection === "about") {
    const aboutImages = [content.profile.aboutImageUrl, ...(content.profile.aboutImages ?? [])].filter((src) =>
      isValidImageSrc(src),
    );

    return (
      <div className="space-y-3 rounded-xl border p-4">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiInfo /> About section
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableBody>
            <TableRow><TableCell className="font-medium">About text</TableCell><TableCell>{content.profile.aboutText || "—"}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">Images</TableCell><TableCell>{aboutImages.length}</TableCell></TableRow>
          </TableBody>
        </Table>
        <div className="space-y-2 rounded-lg border p-3">
          <p className="text-sm font-medium">About media preview</p>
          {aboutImages.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-3">
              {aboutImages.map((src, index) => (
                <div key={`${src}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-md border">
                  <Image
                    src={src.trim()}
                    alt={`About preview ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">No about images added yet.</p>
          )}
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => setAdminView("edit")}>
          Edit
        </Button>
      </div>
    );
  }

  if (activeSection === "contact") {
    return (
      <div className="space-y-3 rounded-xl border p-4">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiMail /> Contact details
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableBody>
            <TableRow><TableCell className="font-medium">Email</TableCell><TableCell>{content.profile.email || "—"}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">Phone</TableCell><TableCell>{content.profile.phone || "—"}</TableCell></TableRow>
            <TableRow><TableCell className="font-medium">Location</TableCell><TableCell>{content.profile.location || "—"}</TableCell></TableRow>
          </TableBody>
        </Table>
        <Button type="button" variant="outline" size="sm" onClick={() => setAdminView("edit")}>
          Edit
        </Button>
      </div>
    );
  }

  if (activeSection === "social") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiMail /> Social links
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Label</TableHead>
              <TableHead className="px-3 py-2">URL</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.socialLinks.map((item, index) => (
              <TableRow key={`${item.label}-${index}`}>
                <TableCell className="px-3 py-2">{item.label}</TableCell>
                <TableCell className="px-3 py-2">{item.url}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedSocialIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          socialLinks: content.socialLinks.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "projects") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> Projects
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Title</TableHead>
              <TableHead className="px-3 py-2">Tech</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.projects.map((project, index) => (
              <TableRow key={project.id}>
                <TableCell className="px-3 py-2">{project.title}</TableCell>
                <TableCell className="px-3 py-2">{project.techStack}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedProjectIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          projects: content.projects.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "experiences") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> Experience
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Year</TableHead>
              <TableHead className="px-3 py-2">Role</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.experiences.map((exp, index) => (
              <TableRow key={exp.id}>
                <TableCell className="px-3 py-2">{exp.year}</TableCell>
                <TableCell className="px-3 py-2">{exp.title} @ {exp.company}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedExperienceIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          experiences: content.experiences.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "skills") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiTrendingUp /> Skills
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Name</TableHead>
              <TableHead className="px-3 py-2">%</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.skills.map((sk, index) => (
              <TableRow key={sk.id}>
                <TableCell className="px-3 py-2">{sk.name}</TableCell>
                <TableCell className="px-3 py-2">{sk.percent}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedSkillIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          skills: content.skills.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "services") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiLayers /> Services
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Title</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.services.map((svc, index) => (
              <TableRow key={svc.id}>
                <TableCell className="px-3 py-2">{svc.title}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedServiceIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          services: content.services.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "sponsors") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiAward /> Sponsors
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Name</TableHead>
              <TableHead className="px-3 py-2">URL</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.sponsors.map((sp, index) => (
              <TableRow key={sp.id}>
                <TableCell className="px-3 py-2">{sp.name}</TableCell>
                <TableCell className="max-w-[200px] truncate px-3 py-2">{sp.url || "—"}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedSponsorIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          sponsors: content.sponsors.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "blogs") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiBookOpen /> Blogs
        </h2>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Title</TableHead>
              <TableHead className="px-3 py-2">Published</TableHead>
              <TableHead className="px-3 py-2">Images</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.blogs.map((blog, index) => (
              <TableRow key={blog.id}>
                <TableCell className="px-3 py-2">{blog.title}</TableCell>
                <TableCell className="px-3 py-2">{blog.publishedAt}</TableCell>
                <TableCell className="px-3 py-2">{blog.images?.length ?? 0}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedBlogIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          blogs: content.blogs.filter((_, i) => i !== index),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "crm") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiBriefcase /> CRM pipeline
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border p-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Pipeline value</p>
            <p className="mt-1 text-xl font-semibold">${crmKpis.pipelineValue.toLocaleString()}</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Won this month</p>
            <p className="mt-1 text-xl font-semibold">{crmKpis.wonThisMonth}</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Overdue follow-ups</p>
            <p className="mt-1 text-xl font-semibold">{crmKpis.overdueFollowUps}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value={crmStageFilter}
            onChange={(e) => setCrmStageFilter(e.target.value as typeof crmStageFilter)}
          >
            <option value="all">All stages</option>
            <option value="lead">Lead</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal</option>
            <option value="negotiation">Negotiation</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>
          <select
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value={crmPriorityFilter}
            onChange={(e) => setCrmPriorityFilter(e.target.value as typeof crmPriorityFilter)}
          >
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Lead</TableHead>
              <TableHead className="px-3 py-2">Service</TableHead>
              <TableHead className="px-3 py-2">Stage</TableHead>
              <TableHead className="px-3 py-2">Follow-up</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCrmRecords.map((record) => {
              const index = content.crmRecords.findIndex((item) => item.id === record.id);
              return (
              <TableRow key={record.id}>
                <TableCell className="px-3 py-2">
                  <p className="font-medium">{record.leadName}</p>
                  <p className="text-xs text-muted-foreground">{record.company}</p>
                </TableCell>
                <TableCell className="px-3 py-2">{record.service}</TableCell>
                <TableCell className="px-3 py-2">{record.stage}</TableCell>
                <TableCell className="px-3 py-2">{record.nextFollowUp || "—"}</TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedCrmRecordIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          crmRecords: content.crmRecords.filter((item) => item.id !== record.id),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (activeSection === "reviews") {
    return (
      <div className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
          <FiMessageCircle /> Reviews
        </h2>
        {content.reviews.length === 0 ? <p className="text-muted-foreground">No reviews submitted yet.</p> : null}
        <Table className="rounded-lg border text-sm">
          <TableHeader className="text-muted-foreground">
            <TableRow>
              <TableHead className="px-3 py-2">Name</TableHead>
              <TableHead className="px-3 py-2">Role</TableHead>
              <TableHead className="px-3 py-2">Message</TableHead>
              <TableHead className="px-3 py-2">Status</TableHead>
              <TableHead className="px-3 py-2">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {content.reviews.map((review, index) => (
              <TableRow key={review.id}>
                <TableCell className="px-3 py-2">{review.name}</TableCell>
                <TableCell className="px-3 py-2">{review.role || "—"}</TableCell>
                <TableCell className="px-3 py-2">{review.message}</TableCell>
                <TableCell className="px-3 py-2">
                  <Badge variant={review.approved ? "default" : "secondary"}>
                    {review.approved ? "Approved" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant={review.approved ? "secondary" : "default"}
                      size="xs"
                      onClick={async () => {
                        const nextContent = {
                          ...content,
                          reviews: content.reviews.map((item) =>
                            item.id === review.id ? { ...item, approved: !item.approved } : item,
                          ),
                        };
                        setContent(nextContent);
                        await fetch("/api/admin/content", {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(nextContent),
                        });
                      }}
                    >
                      {review.approved ? "Unapprove" : "Approve"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedReviewIndex(index);
                        setAdminView("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      onClick={() =>
                        setContent({
                          ...content,
                          reviews: content.reviews.filter((item) => item.id !== review.id),
                        })
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
        <FiMessageCircle /> Inquiries
      </h2>
      {inquiries.length === 0 ? <p className="text-muted-foreground">No inquiries yet.</p> : null}
      <Table className="rounded-lg border text-sm">
        <TableHeader className="text-muted-foreground">
          <TableRow>
            <TableHead className="px-3 py-2">Name</TableHead>
            <TableHead className="px-3 py-2">Email</TableHead>
            <TableHead className="px-3 py-2">Message</TableHead>
            <TableHead className="px-3 py-2">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.map((inquiry, index) => (
            <TableRow key={inquiry.id}>
              <TableCell className="px-3 py-2">{inquiry.name}</TableCell>
              <TableCell className="px-3 py-2">{inquiry.email}</TableCell>
              <TableCell className="px-3 py-2">{inquiry.message}</TableCell>
              <TableCell className="px-3 py-2">
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setSelectedInquiryIndex(index);
                      setAdminView("edit");
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="xs"
                    onClick={async () => {
                      await fetch(`/api/admin/inquiries?id=${inquiry.id}`, { method: "DELETE" });
                      setInquiries((prev) => prev.filter((item) => item.id !== inquiry.id));
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
