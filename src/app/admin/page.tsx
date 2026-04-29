"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Plus, X } from "lucide-react";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiInfo,
  FiLayers,
  FiLogOut,
  FiMail,
  FiMessageCircle,
  FiDatabase,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import CreateView from "@/app/admin/components/CreateView";
import EditView from "@/app/admin/components/EditView";
import ShowView from "@/app/admin/components/ShowView";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { defaultSiteContent } from "@/lib/default-content";
import { SiteContent } from "@/lib/types";
import { cn } from "@/lib/utils";

type EditableContent = Omit<SiteContent, "inquiries">;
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
type AdminView = "list" | "create" | "edit";

const SECTION_LABELS: Record<PanelSection, string> = {
  personal: "Personal details",
  about: "About section",
  contact: "Contact details",
  social: "Social links",
  projects: "Projects",
  blogs: "Blogs",
  experiences: "Experience",
  skills: "Skills",
  services: "Services",
  sponsors: "Sponsors",
  crm: "CRM",
  reviews: "Reviews",
  inquiries: "Inquiries",
};

const SUPPORTS_PLUS: PanelSection[] = [
  "projects",
  "blogs",
  "social",
  "experiences",
  "skills",
  "services",
  "sponsors",
  "crm",
];

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export default function AdminPage() {
  const [content, setContent] = useState<EditableContent | null>(null);
  const [inquiries, setInquiries] = useState<SiteContent["inquiries"]>([]);
  const [status, setStatus] = useState("");
  const [activeSection, setActiveSection] = useState<PanelSection>("personal");
  const [adminView, setAdminView] = useState<AdminView>("list");
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [selectedBlogIndex, setSelectedBlogIndex] = useState(0);
  const [selectedSocialIndex, setSelectedSocialIndex] = useState(0);
  const [selectedInquiryIndex, setSelectedInquiryIndex] = useState(0);
  const [selectedExperienceIndex, setSelectedExperienceIndex] = useState(0);
  const [selectedSkillIndex, setSelectedSkillIndex] = useState(0);
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [selectedSponsorIndex, setSelectedSponsorIndex] = useState(0);
  const [selectedCrmRecordIndex, setSelectedCrmRecordIndex] = useState(0);
  const [selectedReviewIndex, setSelectedReviewIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastSponsorsSnapshotRef = useRef<string | null>(null);
  const sponsorAutosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.body.classList.add("admin-layout");
    return () => {
      document.body.classList.remove("admin-layout");
    };
  }, []);

  useEffect(() => {
    setAdminView("list");
  }, [activeSection]);

  useEffect(() => {
    async function loadData() {
      const [contentRes, inquiryRes] = await Promise.all([
        fetch("/api/admin/content"),
        fetch("/api/admin/inquiries"),
      ]);

      if (contentRes.ok) {
        const data = (await contentRes.json()) as SiteContent;
        setContent({
          profile: data.profile,
          socialLinks: data.socialLinks,
          projects: data.projects,
          blogs: data.blogs,
          experiences: data.experiences ?? defaultSiteContent.experiences,
          skills: data.skills ?? defaultSiteContent.skills,
          services: data.services ?? defaultSiteContent.services,
          sponsors: data.sponsors ?? defaultSiteContent.sponsors,
          crmRecords: data.crmRecords ?? defaultSiteContent.crmRecords,
          reviews: data.reviews ?? defaultSiteContent.reviews,
        });
      }

      if (inquiryRes.ok) {
        const inquiryData = (await inquiryRes.json()) as SiteContent["inquiries"];
        setInquiries(inquiryData);
      }
    }

    void loadData();
  }, []);

  useEffect(() => {
    if (!content) return;

    const nextSnapshot = JSON.stringify(content.sponsors ?? []);
    if (lastSponsorsSnapshotRef.current == null) {
      lastSponsorsSnapshotRef.current = nextSnapshot;
      return;
    }

    if (nextSnapshot === lastSponsorsSnapshotRef.current) {
      return;
    }

    const shouldAutosaveSponsors = activeSection === "sponsors";
    lastSponsorsSnapshotRef.current = nextSnapshot;

    if (!shouldAutosaveSponsors) {
      return;
    }

    if (sponsorAutosaveTimerRef.current) {
      clearTimeout(sponsorAutosaveTimerRef.current);
    }

    sponsorAutosaveTimerRef.current = setTimeout(() => {
      void (async () => {
        const response = await fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(content),
        });
        setStatus(response.ok ? "Sponsors auto-saved." : "Sponsor auto-save failed.");
      })();
    }, 500);

    return () => {
      if (sponsorAutosaveTimerRef.current) {
        clearTimeout(sponsorAutosaveTimerRef.current);
        sponsorAutosaveTimerRef.current = null;
      }
    };
  }, [activeSection, adminView, content]);

  async function saveContent() {
    if (!content) return;

    if (activeSection === "inquiries" && adminView === "edit") {
      const inquiry = inquiries[selectedInquiryIndex];
      if (!inquiry) return;
      const inquiryRes = await fetch("/api/admin/inquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: inquiry.id,
          name: inquiry.name,
          email: inquiry.email,
          message: inquiry.message,
        }),
      });
      setStatus(inquiryRes.ok ? "Inquiry updated successfully." : "Failed to update inquiry.");
      return;
    }

    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });

    setStatus(response.ok ? "Saved successfully." : "Failed to save content.");
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  if (!content) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background p-8">
        <p className="text-muted-foreground">Loading admin panel…</p>
      </main>
    );
  }

  const totalItems =
    content.projects.length +
    content.blogs.length +
    content.socialLinks.length +
    content.experiences.length +
    content.skills.length +
    content.services.length +
    content.sponsors.length +
    content.crmRecords.length +
    content.reviews.length;

  const supportsPlus = SUPPORTS_PLUS.includes(activeSection);
  const showToolbarBack = adminView !== "list";

  const navItem = (id: PanelSection, icon: React.ReactNode, label: string) => (
    <Button
      key={id}
      type="button"
      variant={activeSection === id ? "secondary" : "ghost"}
      className={cn(
        "h-10 shrink-0 justify-start gap-2 whitespace-nowrap rounded-md py-2.5 text-left md:w-full",
        activeSection === id
          ? "bg-white/15 text-white hover:bg-white/20 dark:bg-white/20 dark:text-white"
          : "text-white/80 hover:bg-white/10 hover:text-white",
      )}
      onClick={() => {
        setActiveSection(id);
        setMobileMenuOpen(false);
      }}
    >
      {icon}
      {label}
    </Button>
  );

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="grid h-full md:grid-cols-[250px_1fr]">
        <motion.aside
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full bg-indigo-700 text-white"
        >
          <div className="flex h-full flex-col p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between border-b border-white/20 pb-3 md:mb-5 md:block md:pb-4">
              <p className="text-xs uppercase tracking-[0.3em] text-indigo-100">Novus</p>
              <p className="text-sm font-semibold md:text-lg">Admin Panel</p>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className="md:hidden"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </Button>
            </div>
            <div
              className={cn(
                "-mx-1 flex-1 overflow-y-auto pb-1 md:mx-0 md:pb-0",
                !mobileMenuOpen && "hidden md:block",
              )}
            >
              <div className="flex flex-col gap-1 md:block md:space-y-1">
              {navItem("personal", <FiInfo />, "Dashboard")}
              {navItem("about", <FiInfo />, "About section")}
              {navItem("contact", <FiMail />, "Contact details")}
              {navItem("social", <FiMail />, "Social links")}
              {navItem("projects", <FiBriefcase />, "Projects")}
              {navItem("blogs", <FiBookOpen />, "Blogs")}
              {navItem("experiences", <FiBriefcase />, "Experience")}
              {navItem("skills", <FiTrendingUp />, "Skills")}
              {navItem("services", <FiLayers />, "Services")}
              {navItem("sponsors", <FiAward />, "Sponsors")}
              {navItem("crm", <FiDatabase />, "CRM")}
              {navItem("reviews", <FiMessageCircle />, "Reviews")}
              {navItem("inquiries", <FiMessageCircle />, "Inquiries")}
              </div>
            </div>
            <Button
              type="button"
              variant="secondary"
              className={cn(
                "mt-4 w-full justify-start gap-2 bg-white text-indigo-700 hover:bg-indigo-50",
                mobileMenuOpen ? "flex md:flex" : "hidden md:flex",
              )}
              onClick={logout}
            >
              <FiLogOut className="size-4" />
              Logout
            </Button>
          </div>
        </motion.aside>

        <div className="flex h-full min-h-0 flex-col overflow-hidden">
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:px-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Portfolio Dashboard</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Manage profile, content, CRM pipeline, and inquiries.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800">
                <FiUsers className="size-4 text-indigo-600" />
                <span>Admin</span>
              </div>
            </div>
          </motion.header>

          <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
            <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Card className="border-0 bg-indigo-600 text-white shadow">
                <CardHeader className="pb-2">
                  <CardDescription className="text-indigo-100">Today</CardDescription>
                  <CardTitle className="flex items-end justify-between text-2xl">
                    CRM Leads <span className="text-3xl tabular-nums">{content.crmRecords.length}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-0 bg-slate-700 text-white shadow">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-200">Today</CardDescription>
                  <CardTitle className="flex items-end justify-between text-2xl">
                    Visitors <span className="text-3xl tabular-nums">{content.blogs.length + content.skills.length}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-0 bg-orange-500 text-white shadow">
                <CardHeader className="pb-2">
                  <CardDescription className="text-orange-100">Today</CardDescription>
                  <CardTitle className="flex items-end justify-between text-2xl">
                    Orders <span className="text-3xl tabular-nums">{inquiries.length}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-0 bg-emerald-600 text-white shadow">
                <CardHeader className="pb-2">
                  <CardDescription className="text-emerald-100">Total</CardDescription>
                  <CardTitle className="flex items-end justify-between text-2xl">
                    Records <span className="text-3xl tabular-nums">{totalItems}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-0 bg-violet-600 text-white shadow sm:col-span-2 xl:col-span-4">
                <CardHeader className="pb-2">
                  <CardDescription className="text-violet-100">About quick preview</CardDescription>
                  <CardTitle className="flex flex-wrap items-center justify-between gap-3 text-xl">
                    <span className="line-clamp-1">
                      {content.profile.aboutText?.trim() ? content.profile.aboutText : "No about description added yet."}
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-wide text-violet-100">
                      Images: {(content.profile.aboutImages?.length ?? 0) + (content.profile.aboutImageUrl ? 1 : 0)}
                    </span>
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            <motion.section
              key={`${activeSection}-${adminView}`}
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
            >
              <Card className="border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <CardContent className="pt-6">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <h2 className="text-lg font-semibold tracking-tight">{SECTION_LABELS[activeSection]}</h2>
                    <div className="flex flex-wrap items-center gap-2">
                      {showToolbarBack ? (
                        <Button type="button" variant="outline" size="sm" onClick={() => setAdminView("list")}>
                          Back to list
                        </Button>
                      ) : null}
                      {supportsPlus && adminView === "list" ? (
                        <Button
                          type="button"
                          size="icon"
                          className="shrink-0 bg-indigo-600 hover:bg-indigo-500"
                          aria-label="Add new item"
                          onClick={() => setAdminView("create")}
                        >
                          <Plus className="size-4" />
                        </Button>
                      ) : null}
                    </div>
                  </div>

                  {adminView === "list" ? (
                    <ShowView
                      activeSection={activeSection}
                      content={content}
                      inquiries={inquiries}
                      setContent={setContent}
                      setInquiries={setInquiries}
                      setAdminView={setAdminView}
                      setSelectedProjectIndex={setSelectedProjectIndex}
                      setSelectedBlogIndex={setSelectedBlogIndex}
                      setSelectedSocialIndex={setSelectedSocialIndex}
                      setSelectedInquiryIndex={setSelectedInquiryIndex}
                      setSelectedExperienceIndex={setSelectedExperienceIndex}
                      setSelectedSkillIndex={setSelectedSkillIndex}
                      setSelectedServiceIndex={setSelectedServiceIndex}
                      setSelectedSponsorIndex={setSelectedSponsorIndex}
                      setSelectedCrmRecordIndex={setSelectedCrmRecordIndex}
                      setSelectedReviewIndex={setSelectedReviewIndex}
                    />
                  ) : null}

                  {adminView === "create" ? (
                    <CreateView
                      activeSection={activeSection}
                      content={content}
                      setContent={setContent}
                      onCreated={() => setAdminView("list")}
                    />
                  ) : null}

                  {adminView === "edit" ? (
                    <EditView
                      activeSection={activeSection}
                      content={content}
                      setContent={setContent}
                      selectedProjectIndex={selectedProjectIndex}
                      setSelectedProjectIndex={setSelectedProjectIndex}
                      selectedBlogIndex={selectedBlogIndex}
                      setSelectedBlogIndex={setSelectedBlogIndex}
                      selectedSocialIndex={selectedSocialIndex}
                      setSelectedSocialIndex={setSelectedSocialIndex}
                      selectedInquiryIndex={selectedInquiryIndex}
                      setSelectedInquiryIndex={setSelectedInquiryIndex}
                      selectedExperienceIndex={selectedExperienceIndex}
                      setSelectedExperienceIndex={setSelectedExperienceIndex}
                      selectedSkillIndex={selectedSkillIndex}
                      setSelectedSkillIndex={setSelectedSkillIndex}
                      selectedServiceIndex={selectedServiceIndex}
                      setSelectedServiceIndex={setSelectedServiceIndex}
                      selectedSponsorIndex={selectedSponsorIndex}
                      setSelectedSponsorIndex={setSelectedSponsorIndex}
                      selectedCrmRecordIndex={selectedCrmRecordIndex}
                      setSelectedCrmRecordIndex={setSelectedCrmRecordIndex}
                      selectedReviewIndex={selectedReviewIndex}
                      setSelectedReviewIndex={setSelectedReviewIndex}
                      inquiries={inquiries}
                      setInquiries={setInquiries}
                    />
                  ) : null}
                </CardContent>
              </Card>
            </motion.section>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button type="button" className="w-full bg-indigo-600 hover:bg-indigo-500 sm:w-auto" onClick={saveContent}>
                Save changes
              </Button>
              <Badge variant="secondary">{totalItems} indexed items</Badge>
              {status ? <p className="text-sm text-muted-foreground">{status}</p> : null}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
