import {
  __export
} from "./chunk-PZ5AY32C.js";

// src/handler/routes/content.ts
import { eq as eq4, desc as desc4, and as and4, or as or2, count as drizzleCount3 } from "drizzle-orm";

// ../types/src/schema.ts
var schema_exports = {};
__export(schema_exports, {
  BLOG_REDIRECT_REASONS: () => BLOG_REDIRECT_REASONS,
  analytics: () => analytics,
  auditLogs: () => auditLogs,
  blogAuthors: () => blogAuthors,
  blogPosts: () => blogPosts,
  blogRedirects: () => blogRedirects,
  businessConfig: () => businessConfig,
  contactClicks: () => contactClicks,
  contactSignals: () => contactSignals,
  crmActivities: () => crmActivities,
  crmContacts: () => crmContacts,
  crmDealStageHistory: () => crmDealStageHistory,
  crmDealSuggestions: () => crmDealSuggestions,
  crmDeals: () => crmDeals,
  crmOrganizations: () => crmOrganizations,
  crmPipelineStages: () => crmPipelineStages,
  crmPipelines: () => crmPipelines,
  emailSuppressions: () => emailSuppressions,
  embedSettings: () => embedSettings,
  embeds: () => embeds,
  entityNotes: () => entityNotes,
  expertChatMessages: () => expertChatMessages,
  expertChatSessions: () => expertChatSessions,
  experts: () => experts,
  files: () => files,
  formSubmissions: () => formSubmissions,
  forms: () => forms,
  kbEntries: () => kbEntries,
  kbEntryChunks: () => kbEntryChunks,
  kbEntryEmbeddings: () => kbEntryEmbeddings,
  kbEntryFiles: () => kbEntryFiles,
  kbEntryTags: () => kbEntryTags,
  kbGaps: () => kbGaps,
  kbSources: () => kbSources,
  kbTags: () => kbTags,
  landingPages: () => landingPages,
  newsletterIssues: () => newsletterIssues,
  newsletterSends: () => newsletterSends,
  newsletterSubscribers: () => newsletterSubscribers,
  nurtureApiTokens: () => nurtureApiTokens,
  nurtureFlows: () => nurtureFlows,
  nurtureRuns: () => nurtureRuns,
  operatorChannelMessages: () => operatorChannelMessages,
  operatorChannelThreads: () => operatorChannelThreads,
  operatorMessages: () => operatorMessages,
  operatorPermissions: () => operatorPermissions,
  operatorSessions: () => operatorSessions,
  schemaVersion: () => schemaVersion,
  shortLinkClicks: () => shortLinkClicks,
  shortLinks: () => shortLinks,
  signalBindings: () => signalBindings,
  socialComments: () => socialComments,
  socialIdeas: () => socialIdeas,
  socialPersonas: () => socialPersonas,
  socialPosts: () => socialPosts,
  updateItems: () => updateItems,
  updateLists: () => updateLists,
  variables: () => variables
});
import { index, integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
var blogAuthors = sqliteTable("blog_authors", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  email: text("email"),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  websiteUrl: text("website_url"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var blogPosts = sqliteTable("blog_posts", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  urlPath: text("url_path"),
  title: text("title").notNull(),
  content: text("content").notNull(),
  language: text("language").notNull().default("en"),
  parentPostId: text("parent_post_id"),
  authorId: text("author_id"),
  status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("draft"),
  heroImageUrl: text("hero_image_url"),
  seoTitle: text("seo_title"),
  seoDesc: text("seo_desc"),
  keywords: text("keywords"),
  // JSON string[]
  // Label of the business location this post is localized for (e.g. "San Diego
  // Office"). Null for global/non-local posts. Set by the blog-writing agent.
  locationLabel: text("location_label"),
  // Fingerprint of the SOURCE post's translatable fields at the moment this
  // translation was produced. Only ever set on a translation (a row with
  // parent_post_id). When the original is edited its fingerprint moves on, and
  // the mismatch is what makes "this French page is out of date" a fact rather
  // than a guess. NULL = not a translation, or translated before tracking
  // existed (treated as "unknown", never as stale).
  sourceContentHash: text("source_content_hash"),
  // The source fields themselves (JSON: title, content, seoTitle, seoDesc,
  // keywords) at that same moment, written in the same statement as the hash.
  // What lets a drifted translation be RECONCILED (only the changed passages
  // patched in) instead of re-translated wholesale over somebody's edits. NULL
  // on translations made before it existed; see blog-translation-reconcile.ts.
  sourceSnapshot: text("source_snapshot"),
  publishedAt: integer("published_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var BLOG_REDIRECT_REASONS = ["slug_changed", "unpublished", "deleted", "repaired"];
var blogRedirects = sqliteTable(
  "blog_redirects",
  {
    id: text("id").primaryKey(),
    language: text("language").notNull(),
    slug: text("slug").notNull(),
    targetPostId: text("target_post_id"),
    targetPath: text("target_path"),
    reason: text("reason", { enum: BLOG_REDIRECT_REASONS }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull()
  },
  (t) => ({
    addressIdx: uniqueIndex("uq_blog_redirects_language_slug").on(t.language, t.slug),
    targetPostIdx: index("idx_blog_redirects_target_post_id").on(t.targetPostId)
  })
);
var landingPages = sqliteTable("landing_pages", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  // The language this page is written in, same shape as `blogPosts.language`.
  // Without it a translated money page was invisible to the per-language payoff
  // breakdown and its visits went missing from every language row, so the table
  // could not reconcile with the site totals. Guessing it from the URL prefix
  // was rejected: a guessed denominator silently moves the visits-per-page
  // figure the keep-or-stop translation decision rests on.
  language: text("language").notNull().default("en"),
  // The service + city this page targets (city null for non-local pages).
  service: text("service"),
  city: text("city"),
  status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("draft"),
  heroImageUrl: text("hero_image_url"),
  seoTitle: text("seo_title"),
  seoDesc: text("seo_desc"),
  keywords: text("keywords"),
  // JSON string[]
  publishedAt: integer("published_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var socialPosts = sqliteTable("social_posts", {
  id: text("id").primaryKey(),
  platform: text("platform", { enum: ["instagram", "linkedin", "facebook"] }).notNull(),
  content: text("content").notNull(),
  scheduledAt: integer("scheduled_at", { mode: "timestamp" }),
  status: text("status", { enum: ["pending", "published", "cancelled"] }).notNull().default("pending"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var socialPersonas = sqliteTable("social_personas", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  type: text("type", { enum: ["company", "personal"] }).notNull(),
  platforms: text("platforms").notNull().default("[]"),
  // JSON: SocialPlatform[]
  profileUrls: text("profile_urls").notNull().default("{}"),
  // JSON: Partial<Record<SocialPlatform,string>>
  voiceGuidance: text("voice_guidance"),
  // Standing guidance for AI-drafted comment replies (tone, escalation rules).
  replyGuidance: text("reply_guidance"),
  avatarUrl: text("avatar_url"),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  // Default number of post variations to generate per platform for this persona.
  // Overridable per-run (one-off) and per-schedule. Defaults to 3.
  variationCount: integer("variation_count").notNull().default(3),
  // JSON: PersonaCarouselConfig — carousel design + branding preferences.
  // Null = library defaults.
  carouselConfig: text("carousel_config"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var socialIdeas = sqliteTable("social_ideas", {
  id: text("id").primaryKey(),
  personaId: text("persona_id").notNull(),
  platform: text("platform", { enum: ["linkedin", "x", "instagram", "facebook", "google"] }).notNull(),
  content: text("content").notNull(),
  variationIndex: integer("variation_index").notNull(),
  assets: text("assets").notNull().default("[]"),
  // JSON: SocialAsset[]
  status: text("status", { enum: ["draft", "approved", "archived"] }).notNull().default("draft"),
  // Why the post shipped without a visual asset (generate_social_asset failed
  // during the run). NULL = nothing recorded. Cleared when an asset is applied.
  assetFailure: text("asset_failure"),
  // JSON: GoogleIdeaMeta — platform 'google' only (button + publish receipt).
  // NULL for every other platform. Column added in migration 0053.
  platformMeta: text("platform_meta"),
  workflowRunId: text("workflow_run_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var socialComments = sqliteTable("social_comments", {
  id: text("id").primaryKey(),
  personaId: text("persona_id"),
  platform: text("platform", { enum: ["linkedin", "x", "instagram", "facebook", "google"] }).notNull(),
  authorName: text("author_name"),
  commentText: text("comment_text").notNull(),
  postContext: text("post_context"),
  // One-off guidance for this reply; layers on the persona's reply_guidance.
  note: text("note"),
  sourceUrl: text("source_url"),
  draftReply: text("draft_reply"),
  status: text("status", { enum: ["new", "drafted", "replied", "archived"] }).notNull().default("new"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var businessConfig = sqliteTable("business_config", {
  id: text("id").primaryKey().default("config"),
  name: text("name"),
  description: text("description"),
  hours: text("hours"),
  contact: text("contact"),
  address: text("address"),
  phone: text("phone"),
  email: text("email"),
  website: text("website"),
  seo: text("seo"),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var variables = sqliteTable("variables", {
  id: text("id").primaryKey(),
  key: text("key").notNull(),
  value: text("value").notNull(),
  note: text("note"),
  scope: text("scope", { enum: ["company", "user"] }).notNull().default("company"),
  userId: text("user_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var analytics = sqliteTable("analytics", {
  id: text("id").primaryKey(),
  eventType: text("event_type").notNull(),
  page: text("page"),
  sessionId: text("session_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var forms = sqliteTable("forms", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  fields: text("fields").notNull(),
  // JSON array of FormField[]
  settings: text("settings"),
  // JSON FormSettings object
  status: text("status", { enum: ["active", "archived"] }).notNull().default("active"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var formSubmissions = sqliteTable("form_submissions", {
  id: text("id").primaryKey(),
  formId: text("form_id").notNull(),
  data: text("data").notNull(),
  // JSON object of field values
  metadata: text("metadata"),
  // JSON: IP, user agent, referrer
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var contactClicks = sqliteTable(
  "contact_clicks",
  {
    id: text("id").primaryKey(),
    // `conversion` = a site-marked action (`data-rs-conversion` / `trackConversion`),
    // named in `href` as `conversion:<name>`. The column is plain TEXT with no
    // CHECK constraint, so widening this enum needs no migration.
    kind: text("kind", { enum: ["phone", "email", "booking", "conversion"] }).notNull(),
    href: text("href").notNull(),
    pagePath: text("page_path").notNull(),
    sessionId: text("session_id"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => /* @__PURE__ */ new Date())
  },
  (t) => ({
    createdIdx: index("idx_contact_clicks_created").on(t.createdAt),
    pagePathIdx: index("idx_contact_clicks_page_path").on(t.pagePath)
  })
);
var shortLinks = sqliteTable("short_links", {
  token: text("token").primaryKey(),
  targetUrl: text("target_url").notNull(),
  source: text("source").notNull(),
  sourceId: text("source_id"),
  platform: text("platform"),
  clickCount: integer("click_count").notNull().default(0),
  lastClickedAt: text("last_clicked_at"),
  createdAt: text("created_at").notNull().$defaultFn(() => (/* @__PURE__ */ new Date()).toISOString())
});
var shortLinkClicks = sqliteTable(
  "short_link_clicks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    token: text("token").notNull(),
    clickedAt: text("clicked_at").notNull()
  },
  (t) => ({
    tokenIdx: index("idx_short_link_clicks_token").on(t.token),
    clickedIdx: index("idx_short_link_clicks_clicked_at").on(t.clickedAt)
  })
);
var files = sqliteTable("files", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  // Human caption. Load-bearing for image files: the blog agent picks reference
  // photos by reading these, and "IMG_4821.jpg" tells it nothing. See
  // packages/domain/src/brand-images.ts.
  description: text("description"),
  gcsPath: text("gcs_path").notNull(),
  visibility: text("visibility", { enum: ["public", "private", "password"] }).notNull().default("private"),
  passwordHash: text("password_hash"),
  contentType: text("content_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  category: text("category", { enum: ["blog", "brand", "document", "general"] }).notNull().default("general"),
  blogPostId: text("blog_post_id"),
  uploadedBy: text("uploaded_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var crmOrganizations = sqliteTable("crm_organizations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  website: text("website"),
  industry: text("industry"),
  size: text("size", { enum: ["1-10", "11-50", "51-200", "201-500", "500+"] }),
  phone: text("phone"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  country: text("country"),
  notes: text("notes"),
  customFields: text("custom_fields"),
  // JSON Record<string, unknown>
  status: text("status", { enum: ["active", "archived"] }).notNull().default("active"),
  globalOrgDomain: text("global_org_domain"),
  globalSyncedAt: integer("global_synced_at", { mode: "timestamp" }),
  globalAutoRefresh: integer("global_auto_refresh", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var crmContacts = sqliteTable("crm_contacts", {
  id: text("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  company: text("company"),
  organizationId: text("organization_id"),
  jobTitle: text("job_title"),
  source: text("source", { enum: ["form", "manual", "import", "sdk", "lead_finder", "embed", "api", "email", "agent"] }).notNull().default("manual"),
  sourceId: text("source_id"),
  ownerId: text("owner_id"),
  tags: text("tags"),
  // JSON string[]
  notes: text("notes"),
  status: text("status", { enum: ["active", "archived"] }).notNull().default("active"),
  customFields: text("custom_fields"),
  // JSON Record<string, unknown>
  globalPersonId: text("global_person_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var crmPipelines = sqliteTable("crm_pipelines", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  order: integer("order").notNull().default(0),
  isDefault: integer("is_default", { mode: "boolean" }).notNull().default(false),
  status: text("status", { enum: ["active", "archived"] }).notNull().default("active"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var crmPipelineStages = sqliteTable("crm_pipeline_stages", {
  id: text("id").primaryKey(),
  pipelineId: text("pipeline_id"),
  name: text("name").notNull(),
  order: integer("order").notNull(),
  color: text("color"),
  isDefault: integer("is_default", { mode: "boolean" }).notNull().default(false),
  isClosed: integer("is_closed", { mode: "boolean" }).notNull().default(false),
  rottingThresholdDays: integer("rotting_threshold_days"),
  // deprecated, see rottingThresholdHours
  rottingThresholdHours: integer("rotting_threshold_hours"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var crmDeals = sqliteTable("crm_deals", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  contactId: text("contact_id").notNull(),
  stageId: text("stage_id").notNull(),
  pipelineId: text("pipeline_id"),
  value: integer("value"),
  // in cents
  currency: text("currency").notNull().default("USD"),
  expectedCloseDate: integer("expected_close_date", { mode: "timestamp" }),
  closedAt: integer("closed_at", { mode: "timestamp" }),
  ownerId: text("owner_id"),
  tags: text("tags"),
  // JSON string[]
  notes: text("notes"),
  status: text("status", { enum: ["open", "won", "lost"] }).notNull().default("open"),
  customFields: text("custom_fields"),
  // JSON Record<string, unknown>
  stageEnteredAt: integer("stage_entered_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var crmActivities = sqliteTable("crm_activities", {
  id: text("id").primaryKey(),
  type: text("type", { enum: ["call", "email", "email_received", "meeting", "note", "task", "form_submission", "pipeline_change", "status_change", "deal_created", "website_visit", "embed_chat"] }).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  contactId: text("contact_id"),
  dealId: text("deal_id"),
  userId: text("user_id"),
  assigneeId: text("assignee_id"),
  dueDate: integer("due_date", { mode: "timestamp" }),
  completedAt: integer("completed_at", { mode: "timestamp" }),
  metadata: text("metadata"),
  // JSON Record<string, unknown>
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var entityNotes = sqliteTable(
  "entity_notes",
  {
    id: text("id").primaryKey(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id").notNull(),
    body: text("body").notNull(),
    // User email, 'lucy', or 'loop:<loopId>'.
    author: text("author").notNull(),
    // 'portal' | 'operator' | 'loop' | 'mcp'
    source: text("source").notNull(),
    // Milliseconds, not seconds like most tables here: two notes written in the
    // same second (a note added right after another) must still sort in order.
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull()
  },
  (t) => ({
    entityIdx: index("idx_entity_notes_entity").on(t.entityType, t.entityId, t.createdAt)
  })
);
var crmDealStageHistory = sqliteTable("crm_deal_stage_history", {
  id: text("id").primaryKey(),
  dealId: text("deal_id").notNull(),
  fromStageId: text("from_stage_id"),
  toStageId: text("to_stage_id").notNull(),
  changedBy: text("changed_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var crmDealSuggestions = sqliteTable(
  "crm_deal_suggestions",
  {
    id: text("id").primaryKey(),
    contactId: text("contact_id").notNull(),
    // Widening this list is type-only: the table carries no CHECK constraint,
    // so a new source needs no migration — only a label in the two
    // `Record<CrmDealSuggestionSource, string>` maps, which fail to compile
    // without it.
    sourceType: text("source_type", {
      enum: ["form", "lead_finder", "checklist_promote", "nurture_stop", "nurture_reply_unclear"]
    }).notNull(),
    sourceId: text("source_id"),
    suggestedTitle: text("suggested_title").notNull(),
    suggestedValue: integer("suggested_value"),
    // cents
    status: text("status", { enum: ["pending", "approved", "dismissed"] }).notNull().default("pending"),
    dismissReason: text("dismiss_reason"),
    createdDealId: text("created_deal_id"),
    payloadSnapshot: text("payload_snapshot"),
    // JSON Record<string, unknown>
    reviewedBy: text("reviewed_by"),
    reviewedAt: integer("reviewed_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
  },
  (t) => ({
    statusIdx: index("idx_deal_suggestions_status").on(t.status),
    contactIdx: index("idx_deal_suggestions_contact").on(t.contactId)
  })
);
var nurtureFlows = sqliteTable("nurture_flows", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  // JSON NurtureTrigger[] (array). Legacy rows may contain a single object —
  // parseFlow normalizes both shapes to an array.
  trigger: text("trigger").notNull().default("[]"),
  nodes: text("nodes").notNull().default("[]"),
  // JSON NurtureNode[]
  edges: text("edges").notNull().default("[]"),
  // JSON NurtureEdge[]
  stopConditions: text("stop_conditions").notNull().default("[]"),
  // JSON NurtureStopCondition[]
  onStop: text("on_stop").notNull().default("{}"),
  // JSON NurtureOnStop
  senderRef: text("sender_ref"),
  // JSON SenderRef — who sends this flow's emails (null → tenant default)
  deliveryMode: text("delivery_mode", { enum: ["simulation", "live"] }).notNull().default("live"),
  // 'paused' is type-level only (SQLite has no CHECK constraint here, so no
  // migration was needed). The DB default stays 'active' for legacy rows;
  // createNurtureFlow writes 'paused' explicitly for new flows.
  status: text("status", { enum: ["active", "paused", "archived"] }).notNull().default("active"),
  // How many people from the backlog get their FIRST email per UTC day (0059).
  // NULL → DEFAULT_DAILY_NEW_CONTACT_LIMIT. Follow-up steps never count.
  dailyNewContactLimit: integer("daily_new_contact_limit"),
  // JSON SendWindow — emails only go out inside this window in the business time zone
  // (0064). NULL → DEFAULT_SEND_WINDOW (Mon-Fri 08:00-17:00, on).
  sendWindow: text("send_window"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var nurtureApiTokens = sqliteTable("nurture_api_tokens", {
  id: text("id").primaryKey(),
  flowId: text("flow_id").notNull(),
  name: text("name").notNull(),
  tokenHash: text("token_hash").notNull(),
  prefix: text("prefix").notNull(),
  // First 12 chars of raw token, for display
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  lastUsedAt: integer("last_used_at", { mode: "timestamp" }),
  revokedAt: integer("revoked_at", { mode: "timestamp" })
});
var nurtureRuns = sqliteTable(
  "nurture_runs",
  {
    id: text("id").primaryKey(),
    flowId: text("flow_id").notNull(),
    contactId: text("contact_id").notNull(),
    contactName: text("contact_name").notNull(),
    contactEmail: text("contact_email"),
    contactCompany: text("contact_company"),
    currentNodeId: text("current_node_id"),
    nodeState: text("node_state").notNull().default("{}"),
    // JSON Record<nodeId, NurtureNodeState>
    // Run-scoped key→value blob populated by `workflow` nodes (outputKey → workflow output).
    // Referenced by downstream emails via {{workflow.<outputKey>.<field>}} merge expressions
    // and surfaced to personalizeEmailWithAi as structured context.
    runContext: text("run_context").notNull().default("{}"),
    // 'queued' = in the flow's backlog: created, nothing sent, no current node.
    // The backlog tick releases queued runs FIFO at the flow's daily pace. Type
    // level only — the column has no CHECK constraint, so no migration (0059).
    // 'stalled' = frozen after the flow sat paused for over 30 days (no migration either).
    status: text("status", { enum: ["queued", "active", "stopped", "completed", "stalled"] }).notNull().default("active"),
    stopReason: text("stop_reason"),
    // When a queued run left the backlog (0059). NULL for runs that never queued.
    releasedAt: integer("released_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
  },
  (t) => ({
    flowStatusCreatedIdx: index("idx_nurture_runs_flow_status_created").on(
      t.flowId,
      t.status,
      t.createdAt
    )
  })
);
var contactSignals = sqliteTable("contact_signals", {
  id: text("id").primaryKey(),
  contactId: text("contact_id").notNull(),
  type: text("type").notNull(),
  // CompletionCriterionType
  source: text("source").notNull(),
  externalId: text("external_id"),
  payload: text("payload").notNull().default("{}"),
  // JSON
  occurredAt: integer("occurred_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var signalBindings = sqliteTable("signal_bindings", {
  id: text("id").primaryKey(),
  contactId: text("contact_id").notNull(),
  criterionType: text("criterion_type").notNull(),
  // CompletionCriterionType
  externalId: text("external_id").notNull(),
  consumerKind: text("consumer_kind", { enum: ["nurture_run"] }).notNull(),
  nurtureRunId: text("nurture_run_id"),
  expiresAt: integer("expires_at", { mode: "timestamp" }),
  status: text("status", { enum: ["active", "resolved", "expired"] }).notNull().default("active"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var schemaVersion = sqliteTable("_schema_version", {
  id: text("id").primaryKey().default("version"),
  version: integer("version").notNull(),
  migratedAt: integer("migrated_at", { mode: "timestamp" }).notNull()
});
var auditLogs = sqliteTable("audit_logs", {
  id: text("id").primaryKey(),
  actorType: text("actor_type", { enum: ["user", "worker", "sdk", "system"] }).notNull(),
  actorId: text("actor_id"),
  actorEmail: text("actor_email"),
  action: text("action").notNull(),
  resourceType: text("resource_type").notNull(),
  resourceId: text("resource_id"),
  traceId: text("trace_id"),
  metadata: text("metadata"),
  // JSON Record<string, unknown>
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var experts = sqliteTable("experts", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  systemPrompt: text("system_prompt").notNull().default(""),
  model: text("model").notNull(),
  temperature: integer("temperature").notNull().default(70),
  // stored as int * 100
  toolsEnabled: text("tools_enabled", { mode: "json" }).$type().notNull().default(["search_kb", "flag_missing_knowledge"]),
  maxContextTokens: integer("max_context_tokens").notNull().default(8e3),
  fallbackBehavior: text("fallback_behavior", {
    enum: ["flag_gap", "best_effort", "refuse"]
  }).notNull().default("flag_gap"),
  variableRefs: text("variable_refs", { mode: "json" }).$type().notNull().default([]),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var kbSources = sqliteTable("kb_sources", {
  id: text("id").primaryKey(),
  // 'blog' reads this tenant's blog_posts directly — no crawl, never stale.
  // 'url'  discovers + scrapes pages under a hub URL via Firecrawl.
  type: text("type", { enum: ["blog", "url"] }).notNull(),
  label: text("label").notNull(),
  url: text("url"),
  // 'hub' follows same-origin links beneath `url`; 'single' scrapes only `url`.
  crawlMode: text("crawl_mode", { enum: ["hub", "single"] }).notNull().default("hub"),
  maxPages: integer("max_pages").notNull().default(50),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  status: text("status", { enum: ["idle", "syncing", "error"] }).notNull().default("idle"),
  lastSyncedAt: integer("last_synced_at", { mode: "timestamp" }),
  lastError: text("last_error"),
  entryCount: integer("entry_count").notNull().default(0),
  createdBy: text("created_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var kbEntries = sqliteTable("kb_entries", {
  id: text("id").primaryKey(),
  type: text("type", { enum: ["document", "qa", "procedure", "policy"] }).notNull().default("document"),
  title: text("title").notNull(),
  description: text("description"),
  body: text("body").notNull().default(""),
  // Text extracted from attached files (PDF/txt/md/csv…) by the kb.embed worker.
  // Concatenated, file-name-headed. Appended to the embedding input and returned
  // by search_kb so the Expert can actually read uploaded documents.
  extractedText: text("extracted_text"),
  // Set when the entry was produced by a kb_source sync rather than typed by a
  // human. Such entries are read-only in the editor and are replaced wholesale
  // on the next sync.
  sourceId: text("source_id").references(() => kbSources.id, { onDelete: "cascade" }),
  // Stable identity WITHIN the source (blog post id, or the scraped page URL) so
  // a re-sync updates the same row instead of duplicating it.
  sourceRef: text("source_ref"),
  // Where a human can read the original — surfaced so the Expert can cite it.
  sourceUrl: text("source_url"),
  createdBy: text("created_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var kbTags = sqliteTable("kb_tags", {
  id: text("id").primaryKey(),
  name: text("name").notNull().unique(),
  isSystem: integer("is_system", { mode: "boolean" }).notNull().default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var kbEntryTags = sqliteTable(
  "kb_entry_tags",
  {
    entryId: text("entry_id").notNull().references(() => kbEntries.id, { onDelete: "cascade" }),
    tagId: text("tag_id").notNull().references(() => kbTags.id, { onDelete: "cascade" })
  },
  (t) => ({
    pk: primaryKey({ columns: [t.entryId, t.tagId] })
  })
);
var kbEntryFiles = sqliteTable(
  "kb_entry_files",
  {
    entryId: text("entry_id").notNull().references(() => kbEntries.id, { onDelete: "cascade" }),
    fileId: text("file_id").notNull().references(() => files.id, { onDelete: "cascade" })
  },
  (t) => ({
    pk: primaryKey({ columns: [t.entryId, t.fileId] })
  })
);
var kbEntryEmbeddings = sqliteTable("kb_entry_embeddings", {
  entryId: text("entry_id").primaryKey().references(() => kbEntries.id, { onDelete: "cascade" }),
  model: text("model").notNull(),
  vector: text("vector").notNull(),
  // base64-encoded float32 array
  dim: integer("dim").notNull(),
  bodyHash: text("body_hash").notNull(),
  generatedAt: integer("generated_at", { mode: "timestamp" }).notNull()
});
var kbEntryChunks = sqliteTable("kb_entry_chunks", {
  id: text("id").primaryKey(),
  entryId: text("entry_id").notNull().references(() => kbEntries.id, { onDelete: "cascade" }),
  chunkIndex: integer("chunk_index").notNull(),
  text: text("text").notNull(),
  model: text("model").notNull(),
  vector: text("vector").notNull(),
  // base64-encoded float32 array
  dim: integer("dim").notNull(),
  bodyHash: text("body_hash").notNull(),
  generatedAt: integer("generated_at", { mode: "timestamp" }).notNull()
});
var embeds = sqliteTable("embeds", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  expertId: text("expert_id").notNull().references(() => experts.id, { onDelete: "cascade" }),
  mode: text("mode", { enum: ["anonymous", "email", "portal", "password"] }).notNull(),
  requirePassword: integer("require_password", { mode: "boolean" }).notNull().default(false),
  passwordHash: text("password_hash"),
  allowedDomains: text("allowed_domains", { mode: "json" }).$type().notNull().default([]),
  primaryColor: text("primary_color").notNull().default("#000000"),
  theme: text("theme", { enum: ["light", "dark", "auto"] }).notNull().default("auto"),
  avatarUrl: text("avatar_url"),
  position: text("position", {
    enum: [
      "bottom-right",
      "bottom-left",
      "top-right",
      "top-left",
      "bottom-center",
      "top-center"
    ]
  }).notNull().default("bottom-right"),
  headerTitle: text("header_title"),
  autoOpenDelaySeconds: integer("auto_open_delay_seconds"),
  welcomeMessage: text("welcome_message"),
  suggestedQuestions: text("suggested_questions", { mode: "json" }).$type().notNull().default([]),
  maxMessagesPerDay: integer("max_messages_per_day").notNull().default(1e3),
  maxMessagesPerVisitorPerHour: integer("max_messages_per_visitor_per_hour").notNull().default(30),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  createdBy: text("created_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var embedSettings = sqliteTable("embed_settings", {
  id: text("id").primaryKey().default("config"),
  monthlyCostBudgetCents: integer("monthly_cost_budget_cents").notNull().default(5e3),
  currentMonthSpendCents: integer("current_month_spend_cents").notNull().default(0),
  currentMonthResetAt: integer("current_month_reset_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var expertChatSessions = sqliteTable("expert_chat_sessions", {
  id: text("id").primaryKey(),
  expertId: text("expert_id").notNull().references(() => experts.id, { onDelete: "cascade" }),
  title: text("title"),
  startedBy: text("started_by"),
  source: text("source", { enum: ["portal", "embed", "api"] }).notNull().default("portal"),
  visitorEmail: text("visitor_email"),
  startedAt: integer("started_at", { mode: "timestamp" }).notNull(),
  lastMessageAt: integer("last_message_at", { mode: "timestamp" }).notNull(),
  isTest: integer("is_test", { mode: "boolean" }).notNull().default(false),
  messageCount: integer("message_count").notNull().default(0),
  embedId: text("embed_id").references(() => embeds.id, { onDelete: "set null" }),
  visitorId: text("visitor_id"),
  visitorContactId: text("visitor_contact_id").references(() => crmContacts.id, {
    onDelete: "set null"
  })
});
var expertChatMessages = sqliteTable("expert_chat_messages", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull().references(() => expertChatSessions.id, { onDelete: "cascade" }),
  role: text("role", { enum: ["user", "assistant", "tool", "system"] }).notNull(),
  content: text("content", { mode: "json" }).notNull(),
  tokensIn: integer("tokens_in").notNull().default(0),
  tokensOut: integer("tokens_out").notNull().default(0),
  costCents: integer("cost_cents").notNull().default(0),
  errorMessage: text("error_message"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var kbGaps = sqliteTable("kb_gaps", {
  id: text("id").primaryKey(),
  expertId: text("expert_id").notNull().references(() => experts.id, { onDelete: "cascade" }),
  sessionId: text("session_id").references(() => expertChatSessions.id, { onDelete: "set null" }),
  messageId: text("message_id"),
  question: text("question").notNull(),
  source: text("source", { enum: ["auto", "user_reported"] }).notNull(),
  status: text("status", { enum: ["open", "answered", "dismissed"] }).notNull().default("open"),
  resolvedEntryId: text("resolved_entry_id").references(() => kbEntries.id, {
    onDelete: "set null"
  }),
  resolvedBy: text("resolved_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  resolvedAt: integer("resolved_at", { mode: "timestamp" })
});
var operatorSessions = sqliteTable("operator_sessions", {
  id: text("id").primaryKey(),
  title: text("title"),
  startedBy: text("started_by").notNull(),
  // lowercased user email
  startedAt: integer("started_at", { mode: "timestamp" }).notNull(),
  lastMessageAt: integer("last_message_at", { mode: "timestamp" }).notNull(),
  messageCount: integer("message_count").notNull().default(0)
});
var operatorMessages = sqliteTable("operator_messages", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull().references(() => operatorSessions.id, { onDelete: "cascade" }),
  role: text("role", { enum: ["user", "assistant", "tool"] }).notNull(),
  content: text("content", { mode: "json" }).notNull(),
  tokensIn: integer("tokens_in").notNull().default(0),
  tokensOut: integer("tokens_out").notNull().default(0),
  costCents: integer("cost_cents").notNull().default(0),
  errorMessage: text("error_message"),
  confirmedAt: integer("confirmed_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var operatorPermissions = sqliteTable("operator_permissions", {
  id: text("id").primaryKey(),
  userEmail: text("user_email").notNull().unique(),
  // lowercased; unique per tenant DB
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(false),
  // Record<DomainKey, 'none' | 'read' | 'write' | 'destructive'>
  domains: text("domains", { mode: "json" }).$type().notNull(),
  // Record<toolName, 'allow' | 'deny'>
  toolOverrides: text("tool_overrides", { mode: "json" }).$type().notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
  updatedBy: text("updated_by")
});
var operatorChannelThreads = sqliteTable(
  "operator_channel_threads",
  {
    id: text("id").primaryKey(),
    provider: text("provider").notNull(),
    bindingId: text("binding_id").notNull(),
    integrationInstanceId: text("integration_instance_id").notNull(),
    externalThreadId: text("external_thread_id").notNull(),
    externalConversationId: text("external_conversation_id"),
    operatorSessionId: text("operator_session_id").notNull().references(() => operatorSessions.id, { onDelete: "cascade" }),
    startedByExternalUserId: text("started_by_external_user_id"),
    lastMessageAt: integer("last_message_at", { mode: "timestamp" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull()
  },
  (t) => [uniqueIndex("operator_channel_threads_provider_binding_thread_unique").on(t.provider, t.bindingId, t.externalThreadId)]
);
var operatorChannelMessages = sqliteTable("operator_channel_messages", {
  id: text("id").primaryKey(),
  threadId: text("thread_id").notNull().references(() => operatorChannelThreads.id, { onDelete: "cascade" }),
  direction: text("direction", { enum: ["inbound", "outbound"] }).notNull(),
  providerMessageId: text("provider_message_id"),
  operatorMessageId: text("operator_message_id").references(() => operatorMessages.id, {
    onDelete: "set null"
  }),
  externalUserId: text("external_user_id"),
  externalUserLabel: text("external_user_label"),
  text: text("text").notNull(),
  status: text("status", {
    enum: ["received", "ignored", "queued", "sent", "drafted", "failed"]
  }).notNull(),
  reason: text("reason"),
  rawSummary: text("raw_summary", { mode: "json" }).$type(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull()
});
var newsletterSubscribers = sqliteTable(
  "newsletter_subscribers",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    // stored lowercased
    name: text("name"),
    status: text("status", { enum: ["subscribed", "unsubscribed"] }).notNull().default("subscribed"),
    source: text("source", { enum: ["sdk", "manual", "import"] }).notNull().default("sdk"),
    unsubscribedAt: integer("unsubscribed_at", { mode: "timestamp" }),
    // Which issue's email triggered the unsubscribe. Plain text (no FK) so
    // subscriber rows survive issue deletion.
    unsubscribeIssueId: text("unsubscribe_issue_id"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
  },
  (t) => [uniqueIndex("newsletter_subscribers_email_unique").on(t.email)]
);
var newsletterIssues = sqliteTable("newsletter_issues", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  subject: text("subject").notNull(),
  previewText: text("preview_text"),
  content: text("content").notNull(),
  // markdown source
  status: text("status", { enum: ["draft", "scheduled", "sending", "sent", "failed"] }).notNull().default("draft"),
  senderRef: text("sender_ref"),
  // JSON SenderRef
  scheduledAt: integer("scheduled_at", { mode: "timestamp" }),
  scheduledJobId: text("scheduled_job_id"),
  sentAt: integer("sent_at", { mode: "timestamp" }),
  recipientCount: integer("recipient_count").notNull().default(0),
  sentCount: integer("sent_count").notNull().default(0),
  failedCount: integer("failed_count").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var newsletterSends = sqliteTable(
  "newsletter_sends",
  {
    id: text("id").primaryKey(),
    issueId: text("issue_id").notNull().references(() => newsletterIssues.id, { onDelete: "cascade" }),
    subscriberId: text("subscriber_id").notNull().references(() => newsletterSubscribers.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    // snapshot at send time
    status: text("status", { enum: ["pending", "sent", "failed", "skipped"] }).notNull().default("pending"),
    messageId: text("message_id"),
    error: text("error"),
    openedAt: integer("opened_at", { mode: "timestamp" }),
    openCount: integer("open_count").notNull().default(0),
    clickedAt: integer("clicked_at", { mode: "timestamp" }),
    clickCount: integer("click_count").notNull().default(0),
    sentAt: integer("sent_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull()
  },
  (t) => [uniqueIndex("newsletter_sends_issue_subscriber_unique").on(t.issueId, t.subscriberId)]
);
var updateLists = sqliteTable(
  "update_lists",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),
    // Per-language overrides for `name` / `description`, as a JSON object keyed
    // by language code: {"fr":{"name":"…","description":"…"}}. The columns above
    // stay the tenant's default language and are the fallback for any language
    // nobody has written yet.
    translations: text("translations"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
  },
  (t) => [uniqueIndex("update_lists_slug_unique").on(t.slug)]
);
var updateItems = sqliteTable("update_items", {
  id: text("id").primaryKey(),
  listId: text("list_id").notNull().references(() => updateLists.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  // markdown source
  imageUrl: text("image_url"),
  eventDate: integer("event_date", { mode: "timestamp" }),
  // Per-language overrides for `title` / `body`, as a JSON object keyed by
  // language code: {"fr":{"title":"…","body":"…"}}. The columns above stay the
  // tenant's default language and are the fallback for any language nobody has
  // written yet.
  translations: text("translations"),
  /**
   * @deprecated Vestigial. Updates are short-lived notices — retiring one means
   * deleting it — so draft/published was retired in migration 0055, which set
   * every row to 'published'. Nothing reads this; the column stays because
   * dropping it would be destructive, and the DB default stays 'draft' so the
   * TypeScript schema and the SQLite table do not drift. Every write path
   * passes 'published' explicitly. Do not reintroduce a filter on it.
   */
  status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
  // When the item went live. Kept as the item's own date for ordering and for
  // the "Posted" column; no longer gates visibility.
  publishedAt: integer("published_at", { mode: "timestamp" }),
  // Manual ordering override; null falls back to the natural date order.
  sortOrder: integer("sort_order"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});
var emailSuppressions = sqliteTable(
  "email_suppressions",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    // stored lowercased
    reason: text("reason", { enum: ["unsubscribe", "bounce", "complaint", "manual"] }).notNull().default("unsubscribe"),
    // Which surface produced it, e.g. 'nurture' | 'newsletter' | 'portal'.
    source: text("source"),
    contactId: text("contact_id"),
    flowId: text("flow_id"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull()
  },
  (t) => [uniqueIndex("email_suppressions_email_unique").on(t.email)]
);

// src/handler/db.ts
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
function getClientDb(url, authToken) {
  const isLocal = url.startsWith("file:");
  const client = createClient(
    isLocal ? { url } : { url, authToken }
  );
  return drizzle(client, { schema: schema_exports });
}

// src/queries/newsletter.ts
import { eq, desc, and, count as drizzleCount } from "drizzle-orm";
var DEFAULT_LIMIT = 20;
var MAX_LIMIT = 5e3;
function resolveLimit(limit) {
  if (limit === void 0) return DEFAULT_LIMIT;
  if (limit <= 0) return MAX_LIMIT;
  return Math.min(limit, MAX_LIMIT);
}
function toPublicNewsletterIssue(row) {
  return {
    id: row.id,
    slug: row.slug,
    subject: row.subject,
    previewText: row.previewText,
    content: row.content,
    sentAt: row.sentAt
  };
}
async function getNewsletterIssues(db, opts) {
  const limit = resolveLimit(opts?.limit);
  const offset = opts?.offset ?? 0;
  const rows = await db.select().from(newsletterIssues).where(eq(newsletterIssues.status, "sent")).orderBy(desc(newsletterIssues.sentAt)).limit(limit).offset(offset);
  return rows.map(toPublicNewsletterIssue);
}
async function getNewsletterIssue(db, slug) {
  const rows = await db.select().from(newsletterIssues).where(and(eq(newsletterIssues.slug, slug), eq(newsletterIssues.status, "sent"))).limit(1);
  const row = rows[0];
  return row ? toPublicNewsletterIssue(row) : null;
}
async function getNewsletterIssueCount(db) {
  const result = await db.select({ count: drizzleCount() }).from(newsletterIssues).where(eq(newsletterIssues.status, "sent"));
  return result[0]?.count ?? 0;
}

// src/queries/linking.ts
import { eq as eq3, and as and3, desc as desc3 } from "drizzle-orm";

// ../types/src/blog-linking.ts
var RELATED_ARTICLES_MIN = 3;
var RELATED_ARTICLES_MAX = 5;
var TOPIC_MIN_POSTS = 2;
var BLOG_TOPIC_PATH = "/blog/topic";
function parseKeywords(raw) {
  let list = raw;
  if (typeof raw === "string") {
    const text2 = raw.trim();
    if (!text2) return [];
    try {
      list = JSON.parse(text2);
    } catch {
      list = text2.split(",");
    }
  }
  if (!Array.isArray(list)) return [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const item of list) {
    if (typeof item !== "string") continue;
    const k = item.trim();
    if (!k) continue;
    const key = normalizeTopicKey(k);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(k);
  }
  return out;
}
function normalizeTopicKey(keyword) {
  return keyword.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu, " ").replace(/\s+/g, " ").trim();
}
function topicSlug(keyword) {
  return normalizeTopicKey(keyword).replace(/\s+/g, "-");
}
function normalizeTopicSlugParam(raw) {
  let s = raw;
  try {
    s = decodeURIComponent(raw);
  } catch {
  }
  return s.normalize("NFC").toLowerCase().trim();
}
function foldTopicSlug(slug) {
  return slug.normalize("NFD").replace(/\p{M}+/gu, "").normalize("NFC");
}
var STOPWORDS = /* @__PURE__ */ new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "of",
  "to",
  "in",
  "for",
  "on",
  "with",
  "your",
  "you",
  "how",
  "what",
  "why",
  "when",
  "is",
  "are",
  "it",
  "this",
  "that",
  "from",
  "by",
  "at",
  "as",
  "can",
  "do",
  "does",
  "should",
  "guide",
  "tips",
  "vs",
  "about",
  "into",
  "our",
  "de",
  "la",
  "le",
  "les",
  "des",
  "du",
  "et",
  "un",
  "une",
  "pour",
  "en",
  "sur",
  "vous",
  "votre",
  "vos",
  "comment",
  "quoi",
  "que",
  "qui",
  "est",
  "sont",
  "dans",
  "avec",
  "par"
]);
function significantTokens(text2) {
  const out = /* @__PURE__ */ new Set();
  for (const raw of normalizeTopicKey(text2).split(" ")) {
    if (raw.length < 3 || STOPWORDS.has(raw)) continue;
    out.add(raw);
  }
  return out;
}
function createdAtMs(post) {
  const v = post.createdAt;
  if (v == null) return 0;
  if (v instanceof Date) return v.getTime();
  if (typeof v === "number") return v;
  const t = new Date(v).getTime();
  return Number.isFinite(t) ? t : 0;
}
function compareNewestFirst(a, b) {
  const d = createdAtMs(b) - createdAtMs(a);
  if (d !== 0) return d;
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}
function sameLanguage(a, b) {
  return (a.language ?? "en") === (b.language ?? "en");
}
var KEYWORD_WEIGHT = 3;
var TITLE_WEIGHT = 1;
function relatedScore(a, b) {
  const aKeys = new Set(parseKeywords(a.keywords).map(normalizeTopicKey));
  let shared = 0;
  for (const k of parseKeywords(b.keywords)) if (aKeys.has(normalizeTopicKey(k))) shared += 1;
  const aTitle = significantTokens(a.title);
  let words = 0;
  for (const w of significantTokens(b.title)) if (aTitle.has(w)) words += 1;
  return shared * KEYWORD_WEIGHT + words * TITLE_WEIGHT;
}
function rankRelatedPosts(current, candidates, opts = {}) {
  const min = Math.max(0, opts.min ?? RELATED_ARTICLES_MIN);
  const max = Math.max(min, opts.max ?? RELATED_ARTICLES_MAX);
  const pool = candidates.filter(
    (p) => p.id !== current.id && p.slug !== current.slug && sameLanguage(current, p)
  );
  const scored = pool.map((post) => ({ post, score: relatedScore(current, post) })).sort((x, y) => y.score - x.score || compareNewestFirst(x.post, y.post));
  const picked = [];
  for (const { post, score } of scored) {
    if (picked.length >= max) break;
    if (score <= 0) break;
    picked.push(post);
  }
  if (picked.length < min) {
    const chosen = new Set(picked.map((p) => p.id));
    for (const { post } of scored) {
      if (picked.length >= min) break;
      if (chosen.has(post.id)) continue;
      picked.push(post);
    }
  }
  return picked;
}
function buildBlogTopics(posts) {
  const bySlug = /* @__PURE__ */ new Map();
  for (const post of posts) {
    for (const keyword of parseKeywords(post.keywords)) {
      const slug = topicSlug(keyword);
      if (!slug) continue;
      let entry = bySlug.get(slug);
      if (!entry) {
        entry = { labels: /* @__PURE__ */ new Map(), posts: /* @__PURE__ */ new Map() };
        bySlug.set(slug, entry);
      }
      entry.labels.set(keyword, (entry.labels.get(keyword) ?? 0) + 1);
      entry.posts.set(post.slug, post);
    }
  }
  const topics = [];
  for (const [slug, entry] of bySlug) {
    if (entry.posts.size < TOPIC_MIN_POSTS) continue;
    const label = [...entry.labels.entries()].sort(
      (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)
    )[0][0];
    const ordered = [...entry.posts.values()].sort(compareNewestFirst).map((p) => p.slug);
    topics.push({ slug, label, postSlugs: ordered, postCount: ordered.length });
  }
  return topics.sort((a, b) => b.postCount - a.postCount || (a.slug < b.slug ? -1 : 1));
}
function topicsForPost(post, topics) {
  return topics.filter((t) => t.postSlugs.includes(post.slug));
}

// ../types/src/booking-cta.ts
var INQUIRY_WORDS = /(party|parties|inquir|enquir|quote|estimate)/i;
var NON_BOOKING_FORM_WORDS = /(feedback|survey|review|newsletter|subscribe)/i;
function isNonBookingForm(dest) {
  return NON_BOOKING_FORM_WORDS.test(`${dest.label ?? ""} ${dest.href}`);
}
function bookingDestinationKind(dest) {
  const href = dest.href.trim();
  const lower = href.toLowerCase();
  if (lower.startsWith("tel:")) return "phone";
  if (lower.startsWith("mailto:")) return "email";
  const text2 = `${dest.name ?? ""} ${href}`;
  if (lower.startsWith("/forms/")) return INQUIRY_WORDS.test(text2) ? "inquiry" : "contact";
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(href)) return "booking";
  return INQUIRY_WORDS.test(text2) ? "inquiry" : "booking";
}
function defaultBookingWording(dest) {
  switch (bookingDestinationKind(dest)) {
    case "phone": {
      const phone = dest.href.trim().slice(4).trim();
      return { lead: "Prefer to talk?", label: phone ? `Call ${phone}` : "Call us" };
    }
    case "email":
      return { lead: "Prefer email?", label: "Email us" };
    case "inquiry":
      return { lead: "Planning something?", label: "Send an inquiry" };
    case "contact":
      return { lead: "Have a question?", label: "Send us a message" };
    default:
      return { lead: "Ready to visit?", label: "Book now" };
  }
}
var BOOKING_WORDS = /\b(book|booking|reserve|reservation|discovery|consult|consultation|appointment|schedule|call|demo|quote|estimate|get[\s-]?started|enquir|inquir|talk)/i;
var KIND_RANK = {
  form: 0,
  page: 1,
  phone: 2,
  email: 3
};
function pickBookingCallToAction(candidates) {
  let best = null;
  candidates.forEach((cta, index2) => {
    if (!cta.href) return;
    if (cta.kind === "form" && isNonBookingForm(cta)) return;
    const hosted = cta.kind === "form" || cta.kind === "page";
    const named = hosted && BOOKING_WORDS.test(`${cta.label} ${cta.href}`);
    const rank = (named ? 0 : 10) + KIND_RANK[cta.kind] + index2 / 1e3;
    if (!best || rank < best.rank) best = { cta, rank };
  });
  return best ? best.cta : null;
}
var BOOKING_URL_CONTACT_KEY = "bookingUrl";
var BOOKING_URL_LABEL = "Online booking";
function resolveBookingCallToAction(candidates, bookingUrl) {
  const own = typeof bookingUrl === "string" ? bookingUrl.trim() : "";
  if (own) return { label: BOOKING_URL_LABEL, href: own, kind: "page" };
  return pickBookingCallToAction(candidates);
}
function bookingUrlFromContact(contact) {
  if (!contact || typeof contact !== "object") return null;
  const v = contact[BOOKING_URL_CONTACT_KEY];
  return typeof v === "string" && v.trim() ? v.trim() : null;
}
var BOOKING_CTA_SETTINGS_CONTACT_KEY = "bookingCta";
var BOOKING_CTA_LABEL_MAX = 80;
var BOOKING_CTA_LEAD_MAX = 200;
function cleanLine(value, max) {
  if (typeof value !== "string") return void 0;
  const cleaned = value.replace(/\s+/g, " ").trim().slice(0, max).trim();
  return cleaned || void 0;
}
function normalizeBookingBoxSettings(input) {
  if (!input || typeof input !== "object") return null;
  const raw = input;
  const out = {};
  if (typeof raw.enabled === "boolean") out.enabled = raw.enabled;
  const label = cleanLine(raw.label, BOOKING_CTA_LABEL_MAX);
  if (label) out.label = label;
  const lead = cleanLine(raw.lead, BOOKING_CTA_LEAD_MAX);
  if (lead) out.lead = lead;
  return Object.keys(out).length > 0 ? out : null;
}
function bookingBoxFromContact(contact) {
  if (!contact || typeof contact !== "object") return null;
  return normalizeBookingBoxSettings(
    contact[BOOKING_CTA_SETTINGS_CONTACT_KEY]
  );
}
function isBookingBoxDisabled(settings) {
  return settings?.enabled === false;
}
function withBookingBoxWording(cta, settings) {
  const out = { ...cta };
  if (settings?.label) out.buttonLabel = settings.label;
  if (settings?.lead) out.lead = settings.lead;
  return out;
}
var BOOKING_DESTINATIONS_CONTACT_KEY = "bookingDestinations";
var BOOKING_DESTINATIONS_MAX = 10;
var BOOKING_DESTINATION_KEYWORDS_MAX = 20;
function cleanHref(value) {
  if (typeof value !== "string") return void 0;
  const href = value.trim();
  if (!href || href.length > 500 || /\s/.test(href)) return void 0;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (/^https?:\/\/[^/\s]+/i.test(href)) return href;
  return void 0;
}
function normalizeBookingDestinations(input) {
  if (!Array.isArray(input)) return null;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let primaryTaken = false;
  for (const raw of input) {
    if (out.length >= BOOKING_DESTINATIONS_MAX) break;
    if (!raw || typeof raw !== "object") continue;
    const r = raw;
    const href = cleanHref(r.href);
    const label = cleanLine(r.label, BOOKING_CTA_LABEL_MAX);
    if (!href || !label) continue;
    const hrefKey = href.toLowerCase();
    if (seen.has(hrefKey)) continue;
    seen.add(hrefKey);
    const dest = { label, href };
    if (Array.isArray(r.keywords)) {
      const words = [];
      for (const k of r.keywords) {
        const word = cleanLine(k, 60)?.toLowerCase();
        if (word && !words.includes(word)) words.push(word);
        if (words.length >= BOOKING_DESTINATION_KEYWORDS_MAX) break;
      }
      if (words.length > 0) dest.keywords = words;
    }
    const lead = cleanLine(r.lead, BOOKING_CTA_LEAD_MAX);
    if (lead) dest.lead = lead;
    if (r.primary === true && !primaryTaken) {
      dest.primary = true;
      primaryTaken = true;
    }
    out.push(dest);
  }
  return out.length > 0 ? out : null;
}
function bookingDestinationsFromContact(contact) {
  if (!contact || typeof contact !== "object") return null;
  return normalizeBookingDestinations(
    contact[BOOKING_DESTINATIONS_CONTACT_KEY]
  );
}
var GENERIC_DESTINATION_WORDS = /* @__PURE__ */ new Set([
  "the",
  "and",
  "for",
  "our",
  "your",
  "you",
  "with",
  "now",
  "online",
  "here",
  "page",
  "form",
  "forms",
  "contact",
  "inquiry",
  "enquiry",
  "request",
  "book",
  "booking",
  "reserve",
  "reservation",
  "schedule",
  "call",
  "get",
  "started",
  "talk",
  "send",
  "message",
  "plan",
  "start",
  "free",
  "quote",
  "estimate",
  "appointment",
  "session",
  "visit",
  "https",
  "http",
  "www",
  "com",
  "html"
]);
function stem(word) {
  const w = word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}
function tokens(text2) {
  return text2.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length >= 3).map(stem);
}
function bookingDestinationIntentWords(dest) {
  const out = /* @__PURE__ */ new Set();
  for (const k of dest.keywords ?? []) for (const t of tokens(k)) out.add(t);
  const path = dest.href.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, "");
  for (const t of tokens(`${dest.label} ${path}`)) {
    if (!GENERIC_DESTINATION_WORDS.has(t)) out.add(t);
  }
  return out;
}
function scoreBookingDestination(dest, post) {
  const intent = bookingDestinationIntentWords(dest);
  if (intent.size === 0) return 0;
  const primary = new Set(tokens(post.keywords?.[0] ?? ""));
  const rest = /* @__PURE__ */ new Set([
    ...tokens(post.title ?? ""),
    ...tokens((post.slug ?? "").replace(/-/g, " ")),
    ...(post.keywords ?? []).slice(1).flatMap((k) => tokens(k))
  ]);
  let score = 0;
  for (const word of intent) {
    if (primary.has(word)) score += 2;
    else if (rest.has(word)) score += 1;
  }
  return score;
}
function pickBookingDestinationForPost(options, post) {
  let best = null;
  for (const option of options) {
    const score = scoreBookingDestination(option, post);
    if (score > 0 && (!best || score > best.score)) best = { option, score };
  }
  return best ? best.option : null;
}

// src/queries/content.ts
import { eq as eq2, desc as desc2, and as and2, or, count as drizzleCount2 } from "drizzle-orm";

// src/queries/keywords.ts
function parseStoredKeywords(raw) {
  if (raw === null || raw === void 0) return null;
  let parsed = raw;
  if (typeof raw === "string") {
    if (!raw.trim()) return null;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!Array.isArray(parsed)) return null;
  return parsed.filter((k) => typeof k === "string");
}
function withParsedKeywords(row) {
  return { ...row, keywords: parseStoredKeywords(row.keywords) };
}

// src/queries/content.ts
function toBlogPost(row) {
  return withParsedKeywords(row);
}
var DEFAULT_LIMIT2 = 20;
var MAX_LIMIT2 = 5e3;
function resolveLimit2(limit) {
  if (limit === void 0) return DEFAULT_LIMIT2;
  if (limit <= 0) return MAX_LIMIT2;
  return Math.min(limit, MAX_LIMIT2);
}
async function getBlogPosts(db, opts) {
  const locale = opts?.locale ?? "en";
  const limit = resolveLimit2(opts?.limit);
  const offset = opts?.offset ?? 0;
  const rows = await db.select().from(blogPosts).where(and2(
    eq2(blogPosts.status, "published"),
    eq2(blogPosts.language, locale)
  )).orderBy(desc2(blogPosts.createdAt)).limit(limit).offset(offset);
  return rows.map(toBlogPost);
}
async function getBlogPost(db, slug, locale) {
  const slugMatch = or(eq2(blogPosts.slug, slug), eq2(blogPosts.urlPath, slug));
  const conditions = [slugMatch, eq2(blogPosts.status, "published")];
  if (locale) conditions.push(eq2(blogPosts.language, locale));
  const rows = await db.select().from(blogPosts).where(and2(...conditions)).limit(1);
  return rows[0] ? toBlogPost(rows[0]) : null;
}
async function getBlogPostCount(db, locale) {
  const conditions = [eq2(blogPosts.status, "published")];
  if (locale) conditions.push(eq2(blogPosts.language, locale));
  const result = await db.select({ count: drizzleCount2() }).from(blogPosts).where(and2(...conditions));
  return result[0]?.count ?? 0;
}
async function getBlogAuthors(db) {
  const rows = await db.select().from(blogAuthors).orderBy(desc2(blogAuthors.createdAt));
  return rows;
}
async function getBlogAuthor(db, slug) {
  const rows = await db.select().from(blogAuthors).where(eq2(blogAuthors.slug, slug)).limit(1);
  return rows[0] ?? null;
}
async function getBlogAuthorById(db, id) {
  const rows = await db.select().from(blogAuthors).where(eq2(blogAuthors.id, id)).limit(1);
  return rows[0] ?? null;
}
async function getAuthorPosts(db, authorSlug, opts) {
  const author = await db.select().from(blogAuthors).where(eq2(blogAuthors.slug, authorSlug)).limit(1);
  if (!author[0]) return [];
  const locale = opts?.locale ?? "en";
  const limit = resolveLimit2(opts?.limit);
  const offset = opts?.offset ?? 0;
  const rows = await db.select().from(blogPosts).where(and2(
    eq2(blogPosts.status, "published"),
    eq2(blogPosts.language, locale),
    eq2(blogPosts.authorId, author[0].id)
  )).orderBy(desc2(blogPosts.createdAt)).limit(limit).offset(offset);
  return rows.map(toBlogPost);
}

// src/queries/config.ts
async function getBusinessConfig(db) {
  const rows = await db.select().from(businessConfig).limit(1);
  const config = rows[0];
  if (!config) return null;
  return {
    ...config,
    hours: config.hours ? JSON.parse(config.hours) : null,
    contact: config.contact ? JSON.parse(config.contact) : null,
    address: config.address ? JSON.parse(config.address) : null,
    seo: config.seo ? JSON.parse(config.seo) : null
  };
}

// src/queries/linking.ts
var MAX_POSTS = 5e3;
async function publishedPosts(db, locale) {
  const rows = await db.select().from(blogPosts).where(and3(eq3(blogPosts.status, "published"), eq3(blogPosts.language, locale))).orderBy(desc3(blogPosts.createdAt)).limit(MAX_POSTS);
  return rows.map(toBlogPost);
}
async function getRelatedPosts(db, post, opts = {}) {
  const locale = opts.locale ?? post.language ?? "en";
  const candidates = await publishedPosts(db, locale);
  const rankOpts = {};
  if (opts.min !== void 0) rankOpts.min = opts.min;
  if (opts.max !== void 0) rankOpts.max = opts.max;
  return rankRelatedPosts(post, candidates, rankOpts);
}
async function getBlogTopics(db, locale = "en") {
  const posts = await publishedPosts(db, locale);
  return buildBlogTopics(posts);
}
async function getBlogTopicsForPost(db, post) {
  const topics = await getBlogTopics(db, post.language ?? "en");
  return topicsForPost(post, topics);
}
async function getBlogTopic(db, slug, locale = "en") {
  const posts = await publishedPosts(db, locale);
  const topics = buildBlogTopics(posts);
  const wantedSlug = normalizeTopicSlugParam(slug);
  const topic = topics.find((t) => t.slug === wantedSlug) ?? topics.find((t) => foldTopicSlug(t.slug) === foldTopicSlug(wantedSlug));
  if (!topic) return null;
  const wanted = new Set(topic.postSlugs);
  const bySlug = new Map(posts.filter((p) => wanted.has(p.slug)).map((p) => [p.slug, p]));
  return {
    topic,
    posts: topic.postSlugs.map((s) => bySlug.get(s)).filter((p) => Boolean(p))
  };
}
async function getBookingCallToAction(db, post) {
  const business = await getBusinessConfig(db);
  const box = bookingBoxFromContact(business?.contact);
  if (isBookingBoxDisabled(box)) return null;
  const registered = bookingDestinationsFromContact(business?.contact) ?? [];
  const candidates = [];
  try {
    const rows = await db.select({ slug: forms.slug, name: forms.name }).from(forms).where(eq3(forms.status, "active")).orderBy(desc3(forms.createdAt)).limit(10);
    for (const row of rows) {
      if (!row.slug) continue;
      candidates.push({ label: row.name || row.slug, href: `/forms/${row.slug}`, kind: "form" });
    }
  } catch (err) {
    console.error("[GrowthEngine] getBookingCallToAction: forms unavailable:", err);
  }
  if (business?.phone) {
    candidates.push({
      label: `Call ${business.name ?? "us"}`,
      href: `tel:${business.phone.replace(/[^\d+]/g, "")}`,
      kind: "phone"
    });
  }
  if (business?.email) {
    candidates.push({ label: "Email us", href: `mailto:${business.email}`, kind: "email" });
  }
  const bookingUrl = bookingUrlFromContact(business?.contact);
  const registeredPrimary = registered.find((d) => d.primary);
  const cta = !bookingUrl && registeredPrimary ? { label: registeredPrimary.label, href: registeredPrimary.href, kind: "page" } : resolveBookingCallToAction(
    [
      ...candidates,
      ...registered.map((d) => ({ label: d.label, href: d.href, kind: "page" }))
    ],
    bookingUrl
  );
  if (post) {
    const options = [
      ...registered,
      ...candidates.filter((c) => c.kind === "form").filter((c) => !registered.some((d) => d.href.toLowerCase() === c.href.toLowerCase()))
    ];
    const hit = pickBookingDestinationForPost(options, post);
    if (hit && hit.href.toLowerCase() !== cta?.href.toLowerCase()) {
      const lead = "lead" in hit && typeof hit.lead === "string" ? hit.lead : void 0;
      return {
        label: hit.label,
        href: hit.href,
        kind: hit.href.startsWith("/forms/") ? "form" : "page",
        buttonLabel: hit.label,
        ...lead ? { lead } : {}
      };
    }
  }
  return cta ? withBookingBoxWording(cta, box) : null;
}

// src/handler/routes/content.ts
function toPage(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    content: row.content,
    language: row.language,
    service: row.service,
    city: row.city,
    status: row.status,
    heroImageUrl: row.heroImageUrl,
    seoTitle: row.seoTitle,
    seoDesc: row.seoDesc,
    keywords: parseStoredKeywords(row.keywords),
    publishedAt: row.publishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}
var CACHE_HEADERS = {
  "Cache-Control": "s-maxage=60, stale-while-revalidate=300"
};
var BLOG_FIELDS_WHITELIST = /* @__PURE__ */ new Set([
  "id",
  "slug",
  "urlPath",
  "title",
  "language",
  "status",
  "updatedAt",
  "createdAt",
  "publishedAt",
  "parentPostId",
  "heroImageUrl",
  "seoTitle",
  "seoDesc",
  "authorId"
]);
var DEFAULT_LIMIT3 = 20;
var MAX_LIMIT3 = 5e3;
function parseBlogFields(fieldsParam) {
  if (!fieldsParam) return void 0;
  const requested = fieldsParam.split(",").map((f) => f.trim()).filter(Boolean);
  const valid = requested.filter((f) => BLOG_FIELDS_WHITELIST.has(f));
  if (valid.length === 0) return void 0;
  const selection = {};
  for (const field of valid) {
    const col = blogPosts[field];
    if (col) selection[field] = col;
  }
  return Object.keys(selection).length > 0 ? selection : void 0;
}
function parseLimit(limitParam) {
  if (limitParam === null) return DEFAULT_LIMIT3;
  const n = parseInt(limitParam, 10);
  if (isNaN(n) || n < 0) return DEFAULT_LIMIT3;
  if (n === 0) return MAX_LIMIT3;
  return Math.min(n, MAX_LIMIT3);
}
function parseOffset(offsetParam) {
  if (offsetParam === null) return 0;
  const n = parseInt(offsetParam, 10);
  return isNaN(n) || n < 0 ? 0 : n;
}
async function handleContent(request, tursoUrl, tursoAuthToken) {
  try {
    const url = new URL(request.url);
    const type = url.searchParams.get("type");
    const slug = url.searchParams.get("slug");
    const platform = url.searchParams.get("platform");
    const locale = url.searchParams.get("locale");
    const db = getClientDb(tursoUrl, tursoAuthToken);
    if (type === "blog") {
      const countOnly = url.searchParams.get("count") === "true";
      if (countOnly) {
        const conditions = [eq4(blogPosts.status, "published")];
        if (locale) conditions.push(eq4(blogPosts.language, locale));
        const result = await db.select({ count: drizzleCount3() }).from(blogPosts).where(and4(...conditions));
        return Response.json(
          { count: result[0]?.count ?? 0 },
          { headers: CACHE_HEADERS }
        );
      }
      if (slug) {
        const slugMatch = or2(eq4(blogPosts.slug, slug), eq4(blogPosts.urlPath, slug));
        const conditions = [slugMatch, eq4(blogPosts.status, "published")];
        if (locale) conditions.push(eq4(blogPosts.language, locale));
        const post = await db.select().from(blogPosts).where(and4(...conditions)).limit(1);
        return Response.json(post[0] ? toBlogPost(post[0]) : null, { headers: CACHE_HEADERS });
      }
      const authorSlug = url.searchParams.get("authorSlug");
      if (authorSlug) {
        const author = await db.select().from(blogAuthors).where(eq4(blogAuthors.slug, authorSlug)).limit(1);
        if (!author[0]) {
          return Response.json([], { headers: CACHE_HEADERS });
        }
        const language2 = locale ?? "en";
        const limit2 = parseLimit(url.searchParams.get("limit"));
        const offset2 = parseOffset(url.searchParams.get("offset"));
        const where2 = and4(
          eq4(blogPosts.status, "published"),
          eq4(blogPosts.language, language2),
          eq4(blogPosts.authorId, author[0].id)
        );
        const posts2 = await db.select().from(blogPosts).where(where2).orderBy(desc4(blogPosts.createdAt)).limit(limit2).offset(offset2);
        return Response.json(posts2.map(toBlogPost), { headers: CACHE_HEADERS });
      }
      const language = locale ?? "en";
      const limit = parseLimit(url.searchParams.get("limit"));
      const offset = parseOffset(url.searchParams.get("offset"));
      const fields = parseBlogFields(url.searchParams.get("fields"));
      const where = and4(
        eq4(blogPosts.status, "published"),
        eq4(blogPosts.language, language)
      );
      const posts = fields ? await db.select(fields).from(blogPosts).where(where).orderBy(desc4(blogPosts.createdAt)).limit(limit).offset(offset) : (await db.select().from(blogPosts).where(where).orderBy(desc4(blogPosts.createdAt)).limit(limit).offset(offset)).map(toBlogPost);
      return Response.json(posts, { headers: CACHE_HEADERS });
    }
    if (type === "blog-topics") {
      const language = locale ?? "en";
      if (slug) {
        const page = await getBlogTopic(db, slug, language);
        return Response.json(page, { headers: CACHE_HEADERS });
      }
      const topics = await getBlogTopics(db, language);
      return Response.json(topics, { headers: CACHE_HEADERS });
    }
    if (type === "landing_page") {
      if (slug) {
        const page = await db.select().from(landingPages).where(and4(eq4(landingPages.slug, slug), eq4(landingPages.status, "published"))).limit(1);
        return Response.json(page[0] ? toPage(page[0]) : null, { headers: CACHE_HEADERS });
      }
      const limit = parseLimit(url.searchParams.get("limit"));
      const offset = parseOffset(url.searchParams.get("offset"));
      const pages = await db.select().from(landingPages).where(eq4(landingPages.status, "published")).orderBy(desc4(landingPages.createdAt)).limit(limit).offset(offset);
      return Response.json(pages.map(toPage), { headers: CACHE_HEADERS });
    }
    if (type === "blog-authors") {
      if (slug) {
        const author = await db.select().from(blogAuthors).where(eq4(blogAuthors.slug, slug)).limit(1);
        return Response.json(author[0] ?? null, { headers: CACHE_HEADERS });
      }
      const authors = await db.select().from(blogAuthors).orderBy(desc4(blogAuthors.createdAt));
      return Response.json(authors, { headers: CACHE_HEADERS });
    }
    if (type === "social") {
      if (platform === "instagram" || platform === "linkedin" || platform === "facebook") {
        const posts2 = await db.select().from(socialPosts).where(eq4(socialPosts.platform, platform)).orderBy(desc4(socialPosts.createdAt)).limit(20);
        return Response.json(posts2, { headers: CACHE_HEADERS });
      }
      const posts = await db.select().from(socialPosts).orderBy(desc4(socialPosts.createdAt)).limit(20);
      return Response.json(posts, { headers: CACHE_HEADERS });
    }
    if (type === "newsletter") {
      const countOnly = url.searchParams.get("count") === "true";
      if (countOnly) {
        const result = await db.select({ count: drizzleCount3() }).from(newsletterIssues).where(eq4(newsletterIssues.status, "sent"));
        return Response.json({ count: result[0]?.count ?? 0 }, { headers: CACHE_HEADERS });
      }
      if (slug) {
        const rows2 = await db.select().from(newsletterIssues).where(and4(eq4(newsletterIssues.slug, slug), eq4(newsletterIssues.status, "sent"))).limit(1);
        return Response.json(
          rows2[0] ? toPublicNewsletterIssue(rows2[0]) : null,
          { headers: CACHE_HEADERS }
        );
      }
      const limit = parseLimit(url.searchParams.get("limit"));
      const offset = parseOffset(url.searchParams.get("offset"));
      const rows = await db.select().from(newsletterIssues).where(eq4(newsletterIssues.status, "sent")).orderBy(desc4(newsletterIssues.sentAt)).limit(limit).offset(offset);
      return Response.json(rows.map(toPublicNewsletterIssue), { headers: CACHE_HEADERS });
    }
    return Response.json({ error: "Invalid content type" }, { status: 400 });
  } catch (err) {
    const url = new URL(request.url);
    console.error(`[GrowthEngine] content route error (${url.search}):`, err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/config.ts
var CACHE_HEADERS2 = {
  "Cache-Control": "s-maxage=60, stale-while-revalidate=300"
};
function parseJsonColumn(column, raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    console.error(`[GrowthEngine] config route: ${column} column is not valid JSON, ignoring`);
    return null;
  }
}
async function handleConfig(_request, tursoUrl, tursoAuthToken) {
  try {
    const db = getClientDb(tursoUrl, tursoAuthToken);
    const rows = await db.select().from(businessConfig).limit(1);
    const config = rows[0] ?? null;
    if (!config) {
      return Response.json({ error: "No business config found" }, { status: 404 });
    }
    return Response.json(
      {
        ...config,
        hours: parseJsonColumn("hours", config.hours),
        contact: parseJsonColumn("contact", config.contact),
        address: parseJsonColumn("address", config.address),
        seo: parseJsonColumn("seo", config.seo)
      },
      { headers: CACHE_HEADERS2 }
    );
  } catch (err) {
    console.error("[GrowthEngine] config route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ../types/src/form.ts
var NEWSLETTER_OPT_IN_FIELD = "__newsletterOptIn";
var NEWSLETTER_NAME_FIELD_ALIASES = ["name", "firstname", "first_name", "fullname", "full_name"];
function resolveNewsletterSignup(settings, fields, data) {
  const isNewsletterForm = settings?.kind === "newsletter";
  const optInEnabled = settings?.newsletterOptIn?.enabled === true;
  if (!isNewsletterForm && !optInEnabled) return { subscribe: false, reason: "not-newsletter" };
  if (!isNewsletterForm) {
    const answer = data[NEWSLETTER_OPT_IN_FIELD];
    const consented = answer === true || answer === "true" || answer === "on" || answer === 1;
    if (!consented) return { subscribe: false, reason: "no-consent" };
  }
  const emailField = fields.find((f) => f.type === "email");
  const rawEmail = emailField ? data[emailField.name] : void 0;
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  if (!email) return { subscribe: false, reason: "no-email" };
  const nameField = fields.find(
    (f) => NEWSLETTER_NAME_FIELD_ALIASES.includes(f.name.toLowerCase().replace(/\s+/g, ""))
  );
  const rawName = nameField ? data[nameField.name] : void 0;
  const name = typeof rawName === "string" && rawName.trim() ? rawName.trim() : null;
  return { subscribe: true, email, name };
}
var FORM_CONTACT_FIELD_MAX = { name: 100, email: 320, phone: 40, company: 200, website: 300 };
var CONTACT_KEY_ALIASES = {
  email: ["email", "emailaddress", "youremail", "workemail", "businessemail", "mail"],
  firstName: ["firstname", "fname", "givenname", "yourfirstname"],
  lastName: ["lastname", "lname", "surname", "familyname", "yourlastname"],
  fullName: ["name", "fullname", "yourname", "contactname", "yourfullname"],
  phone: [
    "phone",
    "phonenumber",
    "telephone",
    "tel",
    "mobile",
    "mobilenumber",
    "mobilephone",
    "cell",
    "cellphone",
    "yourphone",
    "contactnumber"
  ],
  company: [
    "company",
    "companyname",
    "organization",
    "organisation",
    "business",
    "businessname",
    "yourcompany"
  ],
  // `companywebsite` is deliberately absent: `company_website` is the SDK's spam honeypot.
  website: ["website", "websiteurl", "yourwebsite", "companyurl", "siteurl", "site", "url"]
};
function normalizeContactKey(key) {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function cleanContactValue(value, max) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text2 = String(value).replace(/\s+/g, " ").trim().slice(0, max);
  return text2 || null;
}
function resolveFormContact(fields, data) {
  const byKey = /* @__PURE__ */ new Map();
  for (const [key, value] of Object.entries(data)) {
    const norm = normalizeContactKey(key);
    if (!byKey.has(norm) && cleanContactValue(value, 1) !== null) byKey.set(norm, value);
  }
  const pick = (aliases, max) => {
    for (const alias of aliases) {
      const v = cleanContactValue(byKey.get(alias), max);
      if (v) return v;
    }
    return null;
  };
  const byType = (type, max) => {
    for (const field of fields) {
      if (field.type !== type) continue;
      const v = cleanContactValue(data[field.name], max);
      if (v) return v;
    }
    return null;
  };
  const M = FORM_CONTACT_FIELD_MAX;
  const email = pick(CONTACT_KEY_ALIASES.email, M.email) ?? byType("email", M.email);
  const phone = pick(CONTACT_KEY_ALIASES.phone, M.phone) ?? byType("tel", M.phone);
  const company = pick(CONTACT_KEY_ALIASES.company, M.company);
  const website = pick(CONTACT_KEY_ALIASES.website, M.website) ?? byType("url", M.website);
  let firstName = pick(CONTACT_KEY_ALIASES.firstName, M.name);
  let lastName = pick(CONTACT_KEY_ALIASES.lastName, M.name);
  if (!firstName) {
    const full = pick(CONTACT_KEY_ALIASES.fullName, M.name);
    if (full) {
      const [first, ...rest] = full.split(" ");
      firstName = first ?? null;
      if (!lastName) lastName = rest.join(" ") || null;
    }
  }
  return {
    email: email ? email.toLowerCase() : null,
    firstName: firstName ?? "",
    lastName: lastName ?? "",
    phone,
    company,
    website
  };
}
function normalizeSubmissionSourcePath(raw) {
  if (typeof raw !== "string") return null;
  let value = raw.trim();
  if (!value || value.length > 2048) return null;
  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname;
    } catch {
      return null;
    }
  }
  if (!value.startsWith("/")) return null;
  value = value.split(/[?#]/, 1)[0] ?? "";
  value = value.replace(/\/+$/, "");
  if (!value) return "/";
  return value.length > 512 ? null : value;
}
function hasRequiredFormValue(value) {
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "number") return Number.isFinite(value);
  return typeof value === "boolean";
}

// ../types/src/audit.ts
async function writeAuditLog(db, params) {
  try {
    await db.insert(auditLogs).values({
      id: globalThis.crypto.randomUUID(),
      actorType: params.actor.type,
      ...params.actor.id != null && { actorId: params.actor.id },
      ...params.actor.email != null && { actorEmail: params.actor.email },
      action: params.action,
      resourceType: params.resourceType,
      ...params.resourceId != null && { resourceId: params.resourceId },
      ...params.traceId != null && { traceId: params.traceId },
      ...params.metadata != null && { metadata: JSON.stringify(params.metadata) },
      createdAt: /* @__PURE__ */ new Date()
    });
  } catch (err) {
    console.error("[audit] could not write an audit log row:", {
      action: params.action,
      resourceType: params.resourceType,
      resourceId: params.resourceId,
      actor: params.actor.id,
      err
    });
  }
}

// ../types/src/form-spam.ts
var FORM_HONEYPOT_FIELD = "company_website";
var FORM_MIN_FILL_MS = 2e3;
var MIN_GIBBERISH_LENGTH = 10;
var MIN_CASE_TRANSITIONS = 4;
function toTimestamp(value) {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : null;
}
function countCaseTransitions(token) {
  let count = 0;
  let prev = null;
  for (const ch of token) {
    const kind = ch === ch.toLowerCase() && ch !== ch.toUpperCase() ? "lower" : ch === ch.toUpperCase() && ch !== ch.toLowerCase() ? "upper" : null;
    if (kind === null) {
      prev = null;
      continue;
    }
    if (prev !== null && prev !== kind) count += 1;
    prev = kind;
  }
  return count;
}
function looksLikeRandomLetters(value) {
  const text2 = (value ?? "").trim();
  if (text2.length < MIN_GIBBERISH_LENGTH || /\s/.test(text2)) return false;
  return countCaseTransitions(text2) >= MIN_CASE_TRANSITIONS;
}
function classifyFormSpam(input) {
  const hp = input.honeypot;
  const honeypotFilled = typeof hp === "string" ? hp.trim() !== "" : hp != null && hp !== false;
  if (honeypotFilled) return { spam: true, reason: "honeypot" };
  const renderedAt = toTimestamp(input.renderedAt);
  const submittedAt = toTimestamp(input.submittedAt);
  if (renderedAt !== null && submittedAt !== null && submittedAt - renderedAt < FORM_MIN_FILL_MS) {
    return { spam: true, reason: "too_fast" };
  }
  const name = (input.name ?? "").trim();
  const message = (input.message ?? "").trim();
  if (looksLikeRandomLetters(name) && (message === "" || looksLikeRandomLetters(message))) {
    return { spam: true, reason: "gibberish" };
  }
  return { spam: false };
}
var NAME_KEYS = /* @__PURE__ */ new Set(["name", "fullname", "firstname", "lastname", "yourname"]);
var MESSAGE_KEYS = /* @__PURE__ */ new Set(["message", "msg", "comment", "comments", "enquiry", "inquiry", "details", "yourmessage"]);
function normKey(key) {
  return key.toLowerCase().replace(/[^a-z]/g, "");
}
function extractSpamTextFields(fields, data) {
  const names = [];
  let message = "";
  for (const [key, value] of Object.entries(data)) {
    if (typeof value !== "string") continue;
    const norm = normKey(key);
    if (NAME_KEYS.has(norm)) names.push(value.trim());
    else if (!message && MESSAGE_KEYS.has(norm)) message = value.trim();
  }
  if (!message) {
    const area = fields.find((f) => f.type === "textarea");
    const v = area ? data[area.name] : void 0;
    if (typeof v === "string") message = v.trim();
  }
  return { name: names.join(" "), message };
}

// ../types/src/form-spam-screen.ts
var FORM_ACCEPTED_HEADER = "X-Form-Accepted";
async function screenFormSubmission(input) {
  const { data, body } = input;
  const honeypot = body.company_website ?? data[FORM_HONEYPOT_FIELD];
  if (FORM_HONEYPOT_FIELD in data) delete data[FORM_HONEYPOT_FIELD];
  const verdict = classifyFormSpam({
    honeypot,
    renderedAt: body.renderedAt,
    submittedAt: body.submittedAt,
    ...extractSpamTextFields(input.fields, data)
  });
  if (!verdict.spam) return null;
  console.warn("[forms] spam blocked:", {
    ...input.tenant ? { tenant: input.tenant } : {},
    slug: input.formSlug,
    formId: input.formId,
    reason: verdict.reason
  });
  await writeAuditLog(input.db, {
    actor: { type: input.actorType ?? "sdk", id: null, email: null },
    action: "form.spam_blocked",
    resourceType: "form",
    resourceId: input.formId,
    metadata: {
      formSlug: input.formSlug,
      reason: verdict.reason,
      data: JSON.stringify(data).slice(0, 4e3)
    }
  });
  return verdict.reason;
}

// ../types/src/update-list.ts
function resolveTranslated(base, override) {
  if (override === void 0 || override.trim() === "") return base;
  return override;
}
function parseTranslations(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed;
  } catch (err) {
    console.error("[updates] ignoring malformed translations JSON:", err);
    return null;
  }
}

// ../types/src/website.ts
var WEBSITE_FILE_MAX_BYTES = 400 * 1024;

// ../types/src/mailbox-connection.ts
var MAILBOX_PROVIDER_PRESETS = [
  {
    id: "gmail",
    label: "Gmail or Google Workspace",
    imap: { host: "imap.gmail.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.gmail.com", port: 465, security: "ssl" },
    passwordHelp: 'Google will not accept your normal password here. Turn on 2-step verification on the account, then create an "app password" and paste that instead. It is a 16-character code that only this connection uses, and you can revoke it at any time without changing your real password.',
    helpUrl: "https://support.google.com/accounts/answer/185833",
    createUrl: "https://myaccount.google.com/apppasswords"
  },
  {
    id: "office365",
    label: "Outlook.com or Microsoft 365",
    imap: { host: "outlook.office365.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.office365.com", port: 587, security: "starttls" },
    passwordHelp: 'Be aware that many Microsoft 365 accounts cannot be connected this way at all. Microsoft switched off password-based IMAP and SMTP for most business accounts, and only your own IT administrator can turn it back on for a mailbox. If the connection fails with "your provider has switched this off", that is what happened. On a personal Outlook.com account, create an app password and use that instead of your normal password.',
    helpUrl: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission",
    createUrl: null
  },
  {
    id: "yahoo",
    label: "Yahoo Mail",
    imap: { host: "imap.mail.yahoo.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.mail.yahoo.com", port: 465, security: "ssl" },
    passwordHelp: 'Yahoo will not accept your normal password here. Generate an "app password" in your Yahoo account security settings and paste that instead.',
    helpUrl: "https://help.yahoo.com/kb/SLN15241.html",
    createUrl: "https://login.yahoo.com/account/security/app-passwords"
  },
  {
    id: "icloud",
    label: "iCloud Mail",
    imap: { host: "imap.mail.me.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.mail.me.com", port: 587, security: "starttls" },
    passwordHelp: 'Apple will not accept your normal password here. Create an "app-specific password" on your Apple Account page and paste that instead. Your username is usually the full iCloud address.',
    helpUrl: "https://support.apple.com/en-us/102654",
    createUrl: "https://account.apple.com/account/manage"
  },
  {
    id: "zoho",
    label: "Zoho Mail",
    imap: { host: "imap.zoho.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.zoho.com", port: 465, security: "ssl" },
    passwordHelp: "If the account has two-factor authentication turned on, Zoho needs an application password rather than your normal one. You can create one in Zoho account security. Check too that IMAP is enabled under Mail Settings, because Zoho ships it off on some plans.",
    helpUrl: "https://www.zoho.com/mail/help/imap-access.html",
    createUrl: "https://accounts.zoho.com/home#security/app_password"
  },
  {
    id: "fastmail",
    label: "Fastmail",
    imap: { host: "imap.fastmail.com", port: 993, security: "ssl" },
    smtp: { host: "smtp.fastmail.com", port: 465, security: "ssl" },
    passwordHelp: "Fastmail requires an app password for mail apps. Create one in Settings, Privacy and Security, with access to Mail, and paste it here.",
    helpUrl: "https://www.fastmail.help/hc/en-us/articles/360058752854",
    createUrl: "https://app.fastmail.com/settings/security/devicekeys/new"
  },
  {
    id: "custom",
    label: "Something else",
    imap: { host: "", port: 993, security: "ssl" },
    smtp: { host: "", port: 587, security: "starttls" },
    passwordHelp: 'Your email provider or whoever set up your email can give you these settings. Look for a page called "IMAP and SMTP settings" or "mail app settings". Most providers use port 993 for reading and 465 or 587 for sending.',
    helpUrl: null,
    createUrl: null
  }
];
var MAILBOX_PRESET_MAP = new Map(
  MAILBOX_PROVIDER_PRESETS.map((p) => [p.id, p])
);

// ../types/src/review-kits.ts
var REVIEW_PLATFORM_CONFIG = {
  google: {
    id: "google",
    label: "Google Business Profile",
    whyItMatters: "Google reviews are the biggest single factor in whether you show up in the local map results when someone nearby searches for what you do.",
    policy: "ask_freely",
    policyNote: 'Google is fine with you asking customers for reviews \u2014 as long as you ask everyone, not just the happy ones, and never offer a discount or freebie in exchange. Asking only satisfied customers ("review gating") is against Google policy and can get your reviews removed.',
    promptGuidance: [
      "Google allows direct requests. Short asks work best: one sentence of thanks, one clear link, no pressure.",
      "Google reviews are read by both people and the local ranking algorithm, so the angles should nudge the customer to name the specific service and the city or neighbourhood in their own words.",
      "Never suggest offering an incentive, and never suggest asking only customers who seemed happy \u2014 say plainly that the ask goes to everyone.",
      "The ask should mention that it takes about a minute, because that is the objection."
    ].join(" "),
    channels: ["sms", "email", "in_person", "printed", "social"],
    countSource: "google_profile"
  },
  yelp: {
    id: "yelp",
    label: "Yelp",
    whyItMatters: 'Yelp still ranks high for "near me" searches in a lot of categories, and its own search sends buyers who are ready to call.',
    policy: "no_direct_asks",
    policyNote: "Yelp does NOT allow you to ask for reviews \u2014 not by text, not by email, not in person. Reviews that look solicited get filtered out of your rating, so asking actively hurts you. What is allowed: showing that you are on Yelp (a window sticker, a link in your footer, your Yelp page in your email signature) and letting people find it themselves.",
    promptGuidance: [
      "Yelp PROHIBITS soliciting reviews. Do NOT produce any message that asks a customer to leave a review, however softly worded.",
      "Produce only passive-presence copy: signage/sticker wording, a website footer line, an email-signature line, a social post that mentions the Yelp page exists without requesting anything.",
      "The angles here are NOT things to tell a customer to say. Frame them instead as the topics the business should make sure it does well and talks about publicly, because those are the things Yelp reviewers tend to mention on their own.",
      "Say explicitly in the playbook that asking directly is against Yelp policy and gets reviews filtered."
    ].join(" "),
    channels: ["printed", "social"],
    countSource: "social_snapshot"
  },
  facebook: {
    id: "facebook",
    label: "Facebook",
    whyItMatters: "Facebook recommendations show up when people ask their local group for a referral, which is how a lot of neighbourhood businesses get found.",
    policy: "ask_freely",
    policyNote: "Facebook allows you to ask for recommendations. Keep it genuine and never pay for one. Recommendations are a yes/no plus a comment, so the comment is what does the work.",
    promptGuidance: [
      "Facebook recommendations are a yes/no plus a short comment, so the ask should nudge toward a specific sentence rather than a long review.",
      "The audience is often local friends-of-friends, so angles should lean on neighbourhood and word-of-mouth language over search phrases.",
      "Never suggest paying for or incentivising a recommendation."
    ].join(" "),
    channels: ["sms", "email", "in_person", "social"],
    countSource: "social_snapshot"
  },
  tripadvisor: {
    id: "tripadvisor",
    label: "TripAdvisor",
    whyItMatters: "For anywhere people eat, stay, or visit, TripAdvisor ranking is close to a booking engine.",
    policy: "ask_freely",
    policyNote: "TripAdvisor allows you to ask, but only if you ask every guest the same way. You may not offer anything in return, and you may not ask only the guests who seemed pleased.",
    promptGuidance: [
      "TripAdvisor reviewers write longer, experience-led reviews, so the angles should be about moments in the visit rather than service keywords.",
      "The ask works best shortly after the visit ends, while the detail is fresh \u2014 reflect that in the timing advice.",
      "Never suggest an incentive or selective asking."
    ].join(" "),
    channels: ["email", "in_person", "printed"],
    countSource: "social_snapshot"
  },
  general: {
    id: "general",
    label: "General / any site",
    whyItMatters: "The same ask works on any review site you end up on \u2014 industry directories, a booking platform, or your own site testimonials.",
    policy: "ask_freely",
    policyNote: "These are platform-neutral. Before you use them anywhere, check that site's own rules on asking for reviews \u2014 some (like Yelp) forbid it entirely.",
    promptGuidance: [
      'Keep every message platform-neutral: refer to "leaving a review" and use a placeholder link, never name a specific site.',
      "This kit is the fallback for review sites we do not have a dedicated profile for, including industry directories and booking platforms.",
      "Because the destination is unknown, include a line in the playbook telling the owner to check that site's solicitation rules first."
    ].join(" "),
    channels: ["sms", "email", "in_person", "printed", "social"],
    countSource: null
  }
};

// ../types/src/contact-enrichment.ts
var FREE_EMAIL_DOMAINS = /* @__PURE__ */ new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "ymail.com",
  "hotmail.com",
  "hotmail.co.uk",
  "outlook.com",
  "live.com",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "protonmail.com",
  "proton.me",
  "gmx.com",
  "gmx.de",
  "gmx.net",
  "mail.com",
  "zoho.com",
  "yandex.com",
  "yandex.ru",
  "qq.com",
  "163.com",
  "126.com",
  "naver.com",
  "hey.com",
  "fastmail.com",
  "tutanota.com",
  "web.de",
  "orange.fr",
  "free.fr",
  "wanadoo.fr",
  "laposte.net",
  "sfr.fr",
  "comcast.net",
  "verizon.net",
  "btinternet.com",
  "sky.com",
  "rediffmail.com"
]);
function canonicalSiteDomain(input) {
  if (!input || typeof input !== "string") return null;
  const trimmed = input.trim();
  if (!trimmed) return null;
  let host;
  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const u = new URL(withProto);
    host = u.hostname;
  } catch {
    return null;
  }
  if (!host || !host.includes(".")) return null;
  return host.toLowerCase().replace(/^www\./, "");
}
var RESERVED_DOMAINS = /* @__PURE__ */ new Set([
  "example.com",
  "example.net",
  "example.org",
  "example.edu",
  "domain.com"
]);
var RESERVED_TLDS = /* @__PURE__ */ new Set([
  "test",
  "invalid",
  "localhost",
  "example",
  "local"
]);
function isCrawlableSiteDomain(domain) {
  if (!domain) return false;
  if (FREE_EMAIL_DOMAINS.has(domain)) return false;
  if (RESERVED_DOMAINS.has(domain)) return false;
  const tld = domain.slice(domain.lastIndexOf(".") + 1);
  return !RESERVED_TLDS.has(tld);
}
var CONTACT_WEBSITE_KEY = "website";
var CONTACT_WEBSITE_REJECTED_MESSAGE = "That doesn't look like a company website. Enter the address of the site their employer publishes, e.g. acme.com.";
function mergeContactWebsite(customFieldsJson, website, onUnparseable) {
  let customFields = {};
  if (customFieldsJson) {
    try {
      const parsed = JSON.parse(customFieldsJson);
      if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
        customFields = parsed;
      } else {
        onUnparseable?.(new Error("customFields is not a JSON object"));
      }
    } catch (err) {
      onUnparseable?.(err);
    }
  }
  const trimmed = typeof website === "string" ? website.trim() : "";
  if (!trimmed) {
    delete customFields[CONTACT_WEBSITE_KEY];
    return { ok: true, customFields, json: JSON.stringify(customFields), website: null };
  }
  if (trimmed.includes("@")) return { ok: false, error: CONTACT_WEBSITE_REJECTED_MESSAGE };
  const domain = canonicalSiteDomain(trimmed);
  if (!domain || !isCrawlableSiteDomain(domain)) {
    return { ok: false, error: CONTACT_WEBSITE_REJECTED_MESSAGE };
  }
  const stored = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  customFields[CONTACT_WEBSITE_KEY] = stored;
  return { ok: true, customFields, json: JSON.stringify(customFields), website: stored };
}

// ../types/src/email-lookup.ts
var EMAIL_LOOKUP_RETRY_DAYS = 30;
var EMAIL_LOOKUP_OUTCOMES = [
  "found",
  "found_catch_all",
  "not_found",
  "no_domain",
  "no_provider",
  "duplicate",
  "unconfirmed",
  "out_of_credits",
  "cache_miss"
];
var EMAIL_LOOKUP_NEXT_STEP = {
  found: "Lucy saved this address",
  found_catch_all: "Lucy saved this address but could not confirm it works, because the company accepts mail for any address",
  no_domain: "Add the company website and Lucy will retry",
  unconfirmed: "The domain accepts any address, so Lucy did not save the guess",
  not_found: `No provider had it. Lucy will retry in ${EMAIL_LOOKUP_RETRY_DAYS} days`,
  out_of_credits: "Email finding credits ran out, so some sources were never asked. Top up and use Find email again",
  duplicate: "Another active contact already has this address",
  no_provider: "No email finding service is set up on this account, so nobody was searched",
  cache_miss: "Only Lucy's saved lead data was checked. Use Find email to search the lead sources"
};
var OUTCOME_SET = new Set(EMAIL_LOOKUP_OUTCOMES);

// ../types/src/index.ts
var SDK_VERSION = "0.1.195";

// src/handler/routes/forms.ts
import { eq as eq5, sql } from "drizzle-orm";
async function trySubscribeFromForm(db, settings, fields, data) {
  try {
    const resolution = resolveNewsletterSignup(settings, fields, data);
    if (!resolution.subscribe) {
      if (resolution.reason === "no-email") {
        console.error(
          "[GrowthEngine] newsletter opt-in skipped \u2014 the form has no email field with a value"
        );
      }
      return;
    }
    const { email, name } = resolution;
    const now = /* @__PURE__ */ new Date();
    const existing = await db.select().from(newsletterSubscribers).where(eq5(newsletterSubscribers.email, email)).limit(1);
    const row = existing[0];
    if (!row) {
      await db.insert(newsletterSubscribers).values({
        id: crypto.randomUUID(),
        email,
        name,
        status: "subscribed",
        source: "sdk",
        createdAt: now,
        updatedAt: now
      });
      console.log("[GrowthEngine] newsletter opt-in \u2014 subscribed via form |", email);
      return;
    }
    if (row.status === "unsubscribed") {
      await db.update(newsletterSubscribers).set({
        status: "subscribed",
        unsubscribedAt: null,
        unsubscribeIssueId: null,
        ...name ? { name } : {},
        updatedAt: now
      }).where(eq5(newsletterSubscribers.id, row.id));
      console.log("[GrowthEngine] newsletter opt-in \u2014 resubscribed via form |", email);
      return;
    }
    if (name && name !== row.name) {
      await db.update(newsletterSubscribers).set({ name, updatedAt: now }).where(eq5(newsletterSubscribers.id, row.id));
    }
  } catch (err) {
    console.error("[GrowthEngine] newsletter opt-in from form failed:", err);
  }
}
async function tryCreateCrmContact(db, submissionId, fields, data) {
  try {
    const contact = resolveFormContact(fields, data);
    if (!contact.email && !contact.firstName) return;
    if (contact.email) {
      const existing = await db.select({ id: crmContacts.id }).from(crmContacts).where(sql`lower(trim(${crmContacts.email})) = ${contact.email}`).limit(1);
      if (existing.length > 0) return;
    }
    const now = /* @__PURE__ */ new Date();
    const contactId = crypto.randomUUID();
    let customFields;
    if (contact.website) {
      const merged = mergeContactWebsite(null, contact.website);
      if (merged.ok && merged.website) customFields = merged.json;
      else if (!merged.ok) {
        console.warn("[GrowthEngine] submitted website rejected:", {
          contactId,
          website: contact.website,
          error: merged.error
        });
      }
    }
    await db.insert(crmContacts).values({
      id: contactId,
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
      company: contact.company,
      ...customFields ? { customFields } : {},
      source: "form",
      sourceId: submissionId,
      status: "active",
      createdAt: now,
      updatedAt: now
    });
  } catch (err) {
    console.error("[GrowthEngine] auto-create CRM contact failed:", err);
  }
}
async function tryRecordSubmissionActivity(brainApiUrl, brainApiKey, formId, submissionId) {
  const url = `${brainApiUrl}/api/sdk/forms/activity`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": brainApiKey },
      body: JSON.stringify({ formId, submissionId })
    });
    if (!res.ok) {
      const rawBody = await res.text().catch(() => "(unreadable body)");
      console.error(
        `[GrowthEngine] forms.activity FAILED | status=${res.status} | formId=${formId} | submissionId=${submissionId} | body=${rawBody.slice(0, 300)}`
      );
    }
  } catch (err) {
    console.error(`[GrowthEngine] forms.activity THREW | url=${url} | formId=${formId} | error:`, err);
  }
}
async function tryNotifyEmails(brainApiUrl, brainApiKey, formName, formSlug, fields, data, notifyEmails, senderEmail, customMessage, useEmailTemplate, from) {
  const url = `${brainApiUrl}/api/sdk/forms/notify`;
  const startedAt = Date.now();
  console.log(
    `[GrowthEngine] forms.notify \u2192 POST ${url} | form=${formSlug} | recipients=${notifyEmails.length} [${notifyEmails.join(", ")}] | replyTo=${senderEmail ?? "(none)"} | from=${from ?? "(default)"} | useEmailTemplate=${useEmailTemplate ?? false}`
  );
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": brainApiKey
      },
      body: JSON.stringify({
        formName,
        formSlug,
        fields: fields.map((f) => ({ label: f.label, name: f.name })),
        data,
        notifyEmails,
        submittedAt: (/* @__PURE__ */ new Date()).toISOString(),
        ...senderEmail ? { senderEmail } : {},
        ...from ? { from } : {},
        ...customMessage ? { customMessage } : {},
        ...useEmailTemplate ? { useEmailTemplate } : {}
      })
    });
    const durationMs = Date.now() - startedAt;
    const contentType = res.headers.get("content-type") ?? "(none)";
    const rawBody = await res.text().catch(() => "(unreadable body)");
    if (!res.ok) {
      console.error(
        `[GrowthEngine] forms.notify FAILED | status=${res.status} | contentType=${contentType} | durationMs=${durationMs} | body=${rawBody.slice(0, 300)}`
      );
      return;
    }
    let parsed = null;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      console.error(
        `[GrowthEngine] forms.notify WARN non-JSON 2xx body | status=${res.status} | contentType=${contentType} | the request likely did NOT reach the Brain route (deployment protection / SSO / redirect). body=${rawBody.slice(0, 300)}`
      );
      return;
    }
    const sent = typeof parsed?.sent === "number" ? parsed.sent : void 0;
    const total = typeof parsed?.total === "number" ? parsed.total : notifyEmails.length;
    if (sent === void 0) {
      console.log(
        `[GrowthEngine] forms.notify accepted | status=${res.status} | durationMs=${durationMs} | response=${rawBody.slice(0, 200)}`
      );
    } else if (sent < total) {
      console.error(
        `[GrowthEngine] forms.notify PARTIAL | only ${sent}/${total} emails sent \u2014 emails are failing INSIDE Brain. Check Brain logs for '[GrowthEngine] form submission email failed' / 'form submission email error'. durationMs=${durationMs}`
      );
    } else {
      console.log(`[GrowthEngine] forms.notify OK | ${sent}/${total} emails sent | durationMs=${durationMs}`);
    }
  } catch (err) {
    console.error(`[GrowthEngine] forms.notify THREW after ${Date.now() - startedAt}ms | url=${url} | error:`, err);
  }
}
async function trySendConfirmationEmail(brainApiUrl, brainApiKey, senderEmail, formName, subject, message, data, replyTo, useEmailTemplate, from) {
  const url = `${brainApiUrl}/api/sdk/forms/confirm`;
  const startedAt = Date.now();
  console.log(
    `[GrowthEngine] forms.confirm \u2192 POST ${url} | to=${senderEmail} | form=${formName} | replyTo=${replyTo ?? "(none)"} | from=${from ?? "(default)"} | useEmailTemplate=${useEmailTemplate ?? false}`
  );
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": brainApiKey
      },
      body: JSON.stringify({
        to: senderEmail,
        formName,
        subject,
        message,
        ...data ? { data } : {},
        ...replyTo ? { replyTo } : {},
        ...from ? { from } : {},
        ...useEmailTemplate ? { useEmailTemplate } : {}
      })
    });
    const durationMs = Date.now() - startedAt;
    const contentType = res.headers.get("content-type") ?? "(none)";
    const rawBody = await res.text().catch(() => "(unreadable body)");
    if (!res.ok) {
      console.error(
        `[GrowthEngine] forms.confirm FAILED | status=${res.status} | contentType=${contentType} | durationMs=${durationMs} | body=${rawBody.slice(0, 300)}`
      );
      return;
    }
    if (!contentType.includes("application/json") && rawBody.trim().startsWith("<")) {
      console.error(
        `[GrowthEngine] forms.confirm WARN non-JSON 2xx body | status=${res.status} | contentType=${contentType} | the request likely did NOT reach the Brain route (deployment protection / SSO / redirect). body=${rawBody.slice(0, 300)}`
      );
      return;
    }
    console.log(
      `[GrowthEngine] forms.confirm OK | status=${res.status} | durationMs=${durationMs} | response=${rawBody.slice(0, 200)}`
    );
  } catch (err) {
    console.error(`[GrowthEngine] forms.confirm THREW after ${Date.now() - startedAt}ms | url=${url} | error:`, err);
  }
}
function buildSubmissionMeta(request, rawSourcePath) {
  const referrer = request.headers.get("referer");
  const userAgent = request.headers.get("user-agent");
  const sourcePath = normalizeSubmissionSourcePath(rawSourcePath) ?? normalizeSubmissionSourcePath(referrer);
  const meta = {
    ...sourcePath ? { sourcePath } : {},
    ...referrer ? { referrer } : {},
    ...userAgent ? { userAgent } : {}
  };
  return Object.keys(meta).length > 0 ? meta : null;
}
async function tryTriggerPipelines(brainApiUrl, brainApiKey, formId, submissionData, db) {
  try {
    const email = submissionData.email ?? submissionData.Email ?? submissionData.e_mail;
    if (!email) return;
    const rows = await db.select({ id: crmContacts.id, firstName: crmContacts.firstName, lastName: crmContacts.lastName }).from(crmContacts).where(eq5(crmContacts.email, String(email))).limit(1);
    const contact = rows[0];
    if (!contact) return;
    const contactName = [contact.firstName, contact.lastName].filter(Boolean).join(" ") || "Unknown";
    const company = submissionData.company ?? submissionData.Company ?? submissionData.organization;
    const url = `${brainApiUrl}/api/sdk/forms/trigger-pipeline`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": brainApiKey
      },
      body: JSON.stringify({
        formId,
        submissionData,
        contactId: contact.id,
        contactName,
        contactEmail: email,
        ...company ? { contactCompany: company } : {}
      })
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "(no body)");
      console.error("[GrowthEngine] pipeline trigger returned error | status:", res.status, "| body:", body);
    } else {
      console.log("[GrowthEngine] pipeline trigger success | formId:", formId);
    }
  } catch (err) {
    console.error("[GrowthEngine] pipeline trigger failed:", err);
  }
}
var FORM_FOREGROUND_BUDGET_MS = 3e3;
async function settleWithin(work, ms) {
  let timer;
  try {
    return await Promise.race([
      work.then(() => "done"),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve("timeout"), ms);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
function keepAlive(work) {
  try {
    const ctx = globalThis[/* @__PURE__ */ Symbol.for("@vercel/request-context")];
    const waitUntil = ctx?.get?.()?.waitUntil;
    if (typeof waitUntil === "function") {
      waitUntil(work);
      return true;
    }
  } catch (err) {
    console.error("[GrowthEngine] form.keep_alive_failed", err);
  }
  return false;
}
async function handleForms(request, tursoUrl, tursoAuthToken, brainApiUrl, brainApiKey, opts = {}) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get("action");
    const slug = url.searchParams.get("slug");
    const db = getClientDb(tursoUrl, tursoAuthToken);
    if (action === "list") {
      const rows = await db.select().from(forms).where(eq5(forms.status, "active"));
      return Response.json(rows);
    }
    if (action === "get" && slug) {
      const rows = await db.select().from(forms).where(eq5(forms.slug, slug)).limit(1);
      return Response.json(rows[0] ?? null);
    }
    if (request.method === "POST" && action === "submit" && slug) {
      const body = await request.json();
      const data = body.data;
      if (!data || typeof data !== "object") {
        return Response.json({ error: "Missing or invalid data field" }, { status: 400 });
      }
      const formRows = await db.select().from(forms).where(eq5(forms.slug, slug)).limit(1);
      const form = formRows[0];
      if (!form) {
        return Response.json({ error: "Form not found" }, { status: 404 });
      }
      const fields = JSON.parse(form.fields);
      const missingFields = [];
      for (const field of fields) {
        if (field.required) {
          const value = data[field.name];
          if (!hasRequiredFormValue(value)) {
            missingFields.push(field.label);
          }
        }
      }
      if (missingFields.length > 0) {
        return Response.json(
          { error: `Missing required fields: ${missingFields.join(", ")}` },
          { status: 400 }
        );
      }
      const spamReason = await screenFormSubmission({
        db,
        formId: form.id,
        formSlug: slug,
        fields,
        data,
        body
      });
      if (spamReason) {
        return Response.json(
          { ok: true, id: crypto.randomUUID() },
          { headers: { [FORM_ACCEPTED_HEADER]: "0" } }
        );
      }
      console.log("[GrowthEngine] form submission received | slug:", slug, "| formId:", form.id);
      const id = crypto.randomUUID();
      const meta = buildSubmissionMeta(request, body.sourcePath);
      await db.insert(formSubmissions).values({
        id,
        formId: form.id,
        data: JSON.stringify(data),
        ...meta ? { metadata: JSON.stringify(meta) } : {},
        createdAt: /* @__PURE__ */ new Date()
      });
      console.log("[GrowthEngine] form submission stored | id:", id, "| slug:", slug);
      await tryCreateCrmContact(db, id, fields, data);
      const settings = form.settings ? JSON.parse(form.settings) : null;
      const submitStartedAt = Date.now();
      const steps = {};
      const timed = async (name, fn) => {
        const stepStartedAt = Date.now();
        try {
          await fn();
        } finally {
          steps[name] = Date.now() - stepStartedAt;
        }
      };
      const followUps = (async () => {
        try {
          await timed("activity", () => tryRecordSubmissionActivity(brainApiUrl, brainApiKey, form.id, id));
          await timed("subscribe", () => trySubscribeFromForm(db, settings, fields, data));
          const notifyEmails = settings?.notifyEmails;
          if (notifyEmails && notifyEmails.length > 0) {
            console.log("[GrowthEngine] form has notifyEmails | count:", notifyEmails.length, "| emails:", notifyEmails.join(","));
            const replyToField = settings?.replyToFieldName ? fields.find((f) => f.name === settings.replyToFieldName && f.type === "email") : fields.find((f) => f.type === "email");
            const senderEmailForReply = replyToField ? String(data[replyToField.name] ?? "") : "";
            await timed(
              "notify",
              () => tryNotifyEmails(brainApiUrl, brainApiKey, form.name, slug, fields, data, notifyEmails, senderEmailForReply || void 0, settings?.notificationEmailMessage, settings?.useEmailTemplateNotification ?? settings?.useEmailTemplate, settings?.notificationFromEmail)
            );
          }
          if (settings?.sendConfirmationEmail) {
            const emailField = fields.find((f) => f.type === "email");
            const senderEmail = emailField ? String(data[emailField.name] ?? "") : "";
            if (senderEmail) {
              await timed(
                "confirm",
                () => trySendConfirmationEmail(
                  brainApiUrl,
                  brainApiKey,
                  senderEmail,
                  form.name,
                  settings.confirmationEmailSubject,
                  settings.confirmationEmailMessage,
                  data,
                  settings.replyToEmail,
                  settings.useEmailTemplateConfirmation ?? settings.useEmailTemplate,
                  settings.confirmationFromEmail
                )
              );
            }
          }
          if ((!notifyEmails || notifyEmails.length === 0) && !settings?.sendConfirmationEmail) {
            console.log("[GrowthEngine] no email notifications configured | slug:", slug);
          }
          await timed(
            "audit",
            () => writeAuditLog(db, {
              actor: { type: "sdk", id: null, email: null },
              action: "form.submit",
              resourceType: "form_submission",
              resourceId: id,
              metadata: { formId: form.id, formSlug: slug }
            })
          );
          await timed("pipelines", () => tryTriggerPipelines(brainApiUrl, brainApiKey, form.id, data, db));
        } catch (err) {
          console.error(
            JSON.stringify({ event: "form.follow_up_failed", formId: form.id, submissionId: id, steps }),
            err
          );
        }
      })();
      const budgetMs = opts.foregroundBudgetMs ?? FORM_FOREGROUND_BUDGET_MS;
      const outcome = await settleWithin(followUps, budgetMs);
      if (outcome === "timeout") {
        const keptAlive = keepAlive(followUps);
        console.warn(
          JSON.stringify({
            event: "form.submit_timing",
            outcome: "background",
            keptAlive,
            budgetMs,
            formId: form.id,
            submissionId: id,
            elapsedMs: Date.now() - submitStartedAt,
            stepsDoneMs: { ...steps }
          })
        );
        void followUps.then(
          () => console.warn(
            JSON.stringify({
              event: "form.submit_timing",
              outcome: "background_finished",
              formId: form.id,
              submissionId: id,
              elapsedMs: Date.now() - submitStartedAt,
              stepsMs: steps
            })
          )
        );
      } else {
        console.log(
          JSON.stringify({
            event: "form.submit_timing",
            outcome: "complete",
            formId: form.id,
            submissionId: id,
            elapsedMs: Date.now() - submitStartedAt,
            stepsMs: steps
          })
        );
      }
      return Response.json({ ok: true, id });
    }
    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    console.error("[GrowthEngine] forms route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/jobs.ts
var PUBLIC_STATUS_JOB_TYPES = /* @__PURE__ */ new Set(["blog.generate", "social.sync"]);
function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}
async function handleJobs(request, brainApiKey) {
  if (request.method !== "GET") {
    console.warn(`[GrowthEngine] jobs route: refused ${request.method} (enqueue jobs server-side with enqueueJob)`);
    return Response.json(
      {
        error: "Method not allowed. Jobs cannot be created through the public /api/rs/jobs route; call enqueueJob() from @growth-engine/sdk-server in server code instead."
      },
      { status: 405, headers: { Allow: "GET" } }
    );
  }
  try {
    const brainBase = globalThis.process?.env?.BRAIN_API_URL ?? "https://brain.yourapp.com";
    if (!isValidUrl(brainBase)) {
      return Response.json({ error: "BRAIN_API_URL is not a valid URL" });
    }
    const url = new URL(request.url);
    const segments = url.pathname.split("/");
    const jobId = segments[segments.length - 1];
    if (!jobId || jobId === "jobs") {
      return Response.json({ error: "Job ID required" }, { status: 400 });
    }
    const res = await fetch(`${brainBase}/api/jobs/${encodeURIComponent(jobId)}`, {
      headers: {
        Authorization: `Bearer ${brainApiKey}`
      }
    });
    if (!res.ok) {
      if (res.status !== 404) {
        console.error("[GrowthEngine] jobs route: Brain returned", res.status, "for job", jobId);
      }
      return Response.json(
        { error: res.status === 404 ? "Job not found" : "Job status unavailable" },
        { status: res.status === 404 ? 404 : 502 }
      );
    }
    const data = await res.json();
    if (typeof data.type !== "string" || !PUBLIC_STATUS_JOB_TYPES.has(data.type)) {
      return Response.json({ error: "Job not found" }, { status: 404 });
    }
    return Response.json({
      jobId: data.jobId,
      type: data.type,
      status: data.status,
      createdAt: data.createdAt
    });
  } catch (err) {
    console.error("[GrowthEngine] jobs route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/analytics.ts
import { nanoid } from "nanoid";
async function handleAnalytics(request, tursoUrl, tursoAuthToken) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = await request.json();
    if (!body.eventType) {
      return Response.json({ error: "eventType is required" }, { status: 400 });
    }
    const db = getClientDb(tursoUrl, tursoAuthToken);
    await db.insert(analytics).values({
      id: nanoid(),
      eventType: body.eventType,
      page: body.page ?? null,
      sessionId: body.sessionId ?? null,
      createdAt: /* @__PURE__ */ new Date()
    });
    return Response.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("[GrowthEngine] analytics route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/contact-clicks.ts
import { and as and5, eq as eq6, gte } from "drizzle-orm";
var KINDS = ["phone", "email", "booking", "conversion"];
var MAX_LEN = 2048;
var DEDUPE_WINDOW_MS = 5e3;
function isKind(value) {
  return typeof value === "string" && KINDS.includes(value);
}
function truncate(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, MAX_LEN);
}
async function handleContactClick(request, tursoUrl, tursoAuthToken) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = await request.json();
    if (!isKind(body.kind)) {
      return Response.json({ error: `kind must be one of: ${KINDS.join(", ")}` }, { status: 400 });
    }
    const href = truncate(body.href);
    if (!href) {
      return Response.json({ error: "href is required" }, { status: 400 });
    }
    const pagePath = truncate(body.pagePath);
    if (!pagePath) {
      return Response.json({ error: "pagePath is required" }, { status: 400 });
    }
    const sessionId = truncate(body.sessionId);
    const db = getClientDb(tursoUrl, tursoAuthToken);
    if (sessionId) {
      const since = new Date(Date.now() - DEDUPE_WINDOW_MS);
      const recent = await db.select({ id: contactClicks.id }).from(contactClicks).where(
        and5(
          eq6(contactClicks.sessionId, sessionId),
          eq6(contactClicks.href, href),
          gte(contactClicks.createdAt, since)
        )
      ).limit(1);
      if (recent.length > 0) {
        return Response.json({ success: true, deduped: true }, { status: 200 });
      }
    }
    const id = crypto.randomUUID();
    await db.insert(contactClicks).values({
      id,
      kind: body.kind,
      href,
      pagePath,
      sessionId: sessionId ?? null,
      createdAt: /* @__PURE__ */ new Date()
    });
    return Response.json({ success: true, id }, { status: 201 });
  } catch (err) {
    console.error("[GrowthEngine] contact-click route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/crm.ts
import { eq as eq7 } from "drizzle-orm";
async function handleCrm(request, tursoUrl, tursoAuthToken) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get("action");
    const db = getClientDb(tursoUrl, tursoAuthToken);
    if (request.method === "POST" && action === "push-lead") {
      const body = await request.json();
      if (!body.firstName?.trim() && !body.email?.trim()) {
        return Response.json(
          { error: "At least firstName or email is required" },
          { status: 400 }
        );
      }
      if (body.email) {
        const existing = await db.select({ id: crmContacts.id }).from(crmContacts).where(eq7(crmContacts.email, body.email.trim())).limit(1);
        if (existing.length > 0) {
          return Response.json({ ok: true, contactId: existing[0].id, existing: true });
        }
      }
      const id = crypto.randomUUID();
      await db.insert(crmContacts).values({
        id,
        firstName: body.firstName?.trim() ?? "Unknown",
        lastName: body.lastName?.trim() ?? "",
        email: body.email?.trim() ?? null,
        phone: body.phone?.trim() ?? null,
        company: body.company?.trim() ?? null,
        source: "sdk",
        status: "active",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      });
      void writeAuditLog(db, {
        actor: { type: "sdk", id: null, email: null },
        action: "crm.contact.sdk_push",
        resourceType: "crm_contact",
        resourceId: id,
        metadata: { email: body.email?.trim() ?? null, company: body.company?.trim() ?? null }
      });
      return Response.json({ ok: true, contactId: id });
    }
    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    console.error("[GrowthEngine] crm route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/go.ts
import { eq as eq8, sql as sql2 } from "drizzle-orm";

// ../types/src/automated-click.ts
var AUTOMATED_USER_AGENT_RE = /bot\b|bot\/|crawler|spider|slurp|preview|scanner|headless|phantomjs|python|curl\/|wget|go-http-client|java\/|okhttp|axios|node-fetch|undici|libwww|httpclient|barracuda|mimecast|proofpoint|urldefense|safelinks|forcepoint|ironport|trendmicro|symantec|fireeye|ms-office|microsoft office existence discovery|facebookexternalhit|facebot|linkedinbot|twitterbot|whatsapp|slackbot|telegrambot|discordbot/i;
var MIN_HUMAN_CLICK_DELAY_MS = 60 * 1e3;
function isLikelyAutomatedClick(input) {
  if (input.method.toUpperCase() === "HEAD") return "head_request";
  const ua = (input.userAgent ?? "").trim();
  if (!ua) return "no_user_agent";
  if (AUTOMATED_USER_AGENT_RE.test(ua)) return "bot_user_agent";
  if (input.armedAt) {
    const now = (input.now ?? /* @__PURE__ */ new Date()).getTime();
    if (now - input.armedAt.getTime() < MIN_HUMAN_CLICK_DELAY_MS) return "too_soon";
  }
  return null;
}

// src/handler/routes/go.ts
var TOKEN_RE = /^[A-Za-z0-9_-]{1,32}$/;
function notFound() {
  return Response.json({ error: "Not found" }, { status: 404 });
}
async function handleGo(request, token, tursoUrl, tursoAuthToken) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  if (!TOKEN_RE.test(token)) return notFound();
  try {
    const db = getClientDb(tursoUrl, tursoAuthToken);
    const rows = await db.select({ targetUrl: shortLinks.targetUrl }).from(shortLinks).where(eq8(shortLinks.token, token)).limit(1);
    const targetUrl = rows[0]?.targetUrl;
    if (!targetUrl) return notFound();
    const automated = isLikelyAutomatedClick({
      method: request.method,
      userAgent: request.headers.get("user-agent"),
      armedAt: null
    });
    if (!automated) {
      try {
        const now = (/* @__PURE__ */ new Date()).toISOString();
        await db.insert(shortLinkClicks).values({ token, clickedAt: now });
        await db.update(shortLinks).set({ clickCount: sql2`${shortLinks.clickCount} + 1`, lastClickedAt: now }).where(eq8(shortLinks.token, token));
      } catch (err) {
        console.error("[GrowthEngine] short-link click write failed:", err, { token });
      }
    }
    return new Response(null, {
      status: 302,
      headers: { Location: targetUrl, "Cache-Control": "no-store" }
    });
  } catch (err) {
    console.error("[GrowthEngine] short-link lookup failed:", err, { token });
    return Response.json({ error: "Internal error" }, { status: 500 });
  }
}

// src/handler/routes/newsletter.ts
import { eq as eq9 } from "drizzle-orm";
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var MAX_EMAIL_LENGTH = 320;
async function handleNewsletter(request, tursoUrl, tursoAuthToken) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get("action");
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }
    if (action !== "subscribe" && action !== "unsubscribe") {
      return Response.json({ error: "Invalid action" }, { status: 400 });
    }
    const body = await request.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";
    const name = rawName.length > 0 ? rawName : null;
    if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
      return Response.json({ error: "A valid email is required" }, { status: 400 });
    }
    const db = getClientDb(tursoUrl, tursoAuthToken);
    const now = /* @__PURE__ */ new Date();
    if (action === "unsubscribe") {
      const rows = await db.select().from(newsletterSubscribers).where(eq9(newsletterSubscribers.email, email)).limit(1);
      const row2 = rows[0];
      if (row2 && row2.status !== "unsubscribed") {
        await db.update(newsletterSubscribers).set({ status: "unsubscribed", unsubscribedAt: now, updatedAt: now }).where(eq9(newsletterSubscribers.id, row2.id));
      }
      return Response.json({ ok: true, unsubscribed: true });
    }
    const existing = await db.select().from(newsletterSubscribers).where(eq9(newsletterSubscribers.email, email)).limit(1);
    const row = existing[0];
    if (!row) {
      await db.insert(newsletterSubscribers).values({
        id: crypto.randomUUID(),
        email,
        name,
        status: "subscribed",
        source: "sdk",
        createdAt: now,
        updatedAt: now
      });
    } else if (row.status === "unsubscribed") {
      await db.update(newsletterSubscribers).set({
        status: "subscribed",
        unsubscribedAt: null,
        unsubscribeIssueId: null,
        ...name ? { name } : {},
        updatedAt: now
      }).where(eq9(newsletterSubscribers.id, row.id));
    } else if (name && name !== row.name) {
      await db.update(newsletterSubscribers).set({ name, updatedAt: now }).where(eq9(newsletterSubscribers.id, row.id));
    }
    return Response.json({ ok: true, subscribed: true });
  } catch (err) {
    console.error("[GrowthEngine] newsletter route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/updates.ts
import { eq as eq10, sql as sql3 } from "drizzle-orm";
var CACHE_HEADERS3 = {
  "Cache-Control": "s-maxage=60, stale-while-revalidate=300"
};
var DEFAULT_LIMIT4 = 20;
var MAX_LIMIT4 = 100;
function parseLang(raw) {
  const code = raw?.trim().toLowerCase().split(/[-_]/)[0];
  if (!code || !/^[a-z]{2,3}$/.test(code)) return null;
  return code;
}
function resolveList(row, lang) {
  const base = { id: row.id, name: row.name, slug: row.slug, description: row.description };
  if (!lang) return { ...base, language: null };
  const entry = parseTranslations(row.translations)?.[lang];
  if (!entry) return { ...base, language: null };
  const name = resolveTranslated(row.name, entry.name);
  const description = resolveTranslated(row.description ?? "", entry.description ?? void 0);
  const translated = name !== row.name || description !== (row.description ?? "");
  return {
    ...base,
    name,
    description: description === "" ? null : description,
    language: translated ? lang : null
  };
}
function resolveItem(row, lang) {
  const base = {
    id: row.id,
    title: row.title,
    body: row.body,
    imageUrl: row.imageUrl,
    eventDate: row.eventDate,
    publishedAt: row.publishedAt
  };
  if (!lang) return { ...base, language: null };
  const entry = parseTranslations(row.translations)?.[lang];
  if (!entry) return { ...base, language: null };
  const title = resolveTranslated(row.title, entry.title);
  const body = resolveTranslated(row.body, entry.body);
  const translated = title !== row.title || body !== row.body;
  return { ...base, title, body, language: translated ? lang : null };
}
function parseLimit2(limitParam) {
  if (limitParam === null) return DEFAULT_LIMIT4;
  const n = Number.parseInt(limitParam, 10);
  if (Number.isNaN(n) || n < 1) return DEFAULT_LIMIT4;
  return Math.min(n, MAX_LIMIT4);
}
async function handleUpdates(request, tursoUrl, tursoAuthToken) {
  try {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }
    const url = new URL(request.url);
    const action = url.searchParams.get("action");
    const lang = parseLang(url.searchParams.get("lang"));
    const db = getClientDb(tursoUrl, tursoAuthToken);
    if (action === "lists") {
      const rows = await db.select({
        id: updateLists.id,
        name: updateLists.name,
        slug: updateLists.slug,
        description: updateLists.description,
        translations: updateLists.translations
      }).from(updateLists).orderBy(updateLists.name);
      const lists = rows.map((row) => resolveList(row, lang));
      return Response.json({ lists }, {
        headers: CACHE_HEADERS3
      });
    }
    if (action === "items") {
      const listSlug = url.searchParams.get("list")?.trim();
      if (!listSlug) {
        return Response.json({ error: "A list slug is required" }, { status: 400 });
      }
      const listRows = await db.select({
        id: updateLists.id,
        name: updateLists.name,
        slug: updateLists.slug,
        description: updateLists.description,
        translations: updateLists.translations
      }).from(updateLists).where(eq10(updateLists.slug, listSlug)).limit(1);
      const listRow = listRows[0];
      if (!listRow) {
        return Response.json({ error: "Update list not found" }, { status: 404 });
      }
      const list = resolveList(listRow, lang);
      const limit = parseLimit2(url.searchParams.get("limit"));
      const itemRows = await db.select({
        id: updateItems.id,
        title: updateItems.title,
        body: updateItems.body,
        imageUrl: updateItems.imageUrl,
        eventDate: updateItems.eventDate,
        publishedAt: updateItems.publishedAt,
        translations: updateItems.translations
      }).from(updateItems).where(eq10(updateItems.listId, listRow.id)).orderBy(
        sql3`coalesce(${updateItems.eventDate}, ${updateItems.publishedAt}, ${updateItems.createdAt}) desc`
      ).limit(limit);
      const items = itemRows.map((row) => resolveItem(row, lang));
      return Response.json(
        { list, items },
        { headers: CACHE_HEADERS3 }
      );
    }
    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    const url = new URL(request.url);
    console.error(`[sdk:updates] route error (${url.search}):`, err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/routes/variables.ts
import { asc, eq as eq11 } from "drizzle-orm";
var CACHE_HEADERS4 = {
  "Cache-Control": "s-maxage=60, stale-while-revalidate=300"
};
async function handleVariables(request, tursoUrl, tursoAuthToken) {
  try {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }
    const db = getClientDb(tursoUrl, tursoAuthToken);
    const rows = await db.select({ key: variables.key, value: variables.value }).from(variables).where(eq11(variables.scope, "company")).orderBy(asc(variables.updatedAt));
    const map = {};
    for (const row of rows) {
      map[row.key] = row.value;
    }
    return Response.json({ variables: map }, { headers: CACHE_HEADERS4 });
  } catch (err) {
    console.error("[sdk:variables] route error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// src/handler/index.ts
var CONTACT_CLICKS_SUPPORTED = true;
var SHORT_LINKS_SUPPORTED = true;
function isValidUrl2(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}
function resolveRoute(pathname) {
  const match = pathname.match(/\/api\/rs\/(.+)/);
  if (!match?.[1]) return null;
  return match[1];
}
function createDisabledHandler(structuralLinks, securityHeaders) {
  async function handleRequest(request) {
    const url = new URL(request.url);
    const route = resolveRoute(url.pathname);
    if (!route) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }
    if (route === "content") {
      const type = url.searchParams.get("type");
      if (type === "blog-authors") {
        const slug2 = url.searchParams.get("slug");
        if (slug2) return Response.json(null);
        return Response.json([]);
      }
      const slug = url.searchParams.get("slug");
      const countOnly = url.searchParams.get("count") === "true";
      if (countOnly) return Response.json({ count: 0 });
      if (slug) return Response.json(null);
      return Response.json([]);
    }
    if (route === "config") {
      return Response.json(null);
    }
    if (route.startsWith("forms")) {
      const action = url.searchParams.get("action");
      if (action === "submit") return Response.json({ ok: false, error: "SDK not configured" });
      if (action === "get") return Response.json(null);
      return Response.json([]);
    }
    if (route.startsWith("jobs")) {
      return Response.json({ error: "SDK not configured" });
    }
    if (route === "analytics") {
      return Response.json({ success: true });
    }
    if (route === "contact-click") {
      return Response.json({ success: true });
    }
    if (route.startsWith("crm")) {
      return Response.json({ ok: false, error: "SDK not configured" });
    }
    if (route === "newsletter") {
      return Response.json({ ok: false, error: "SDK not configured" });
    }
    if (route === "updates") {
      const action = url.searchParams.get("action");
      if (action === "items") return Response.json({ list: null, items: [] });
      return Response.json({ lists: [] });
    }
    if (route === "variables") {
      return Response.json({ variables: {} });
    }
    if (route === "sdk-status") {
      return Response.json({
        sdkVersion: SDK_VERSION,
        structuralLinks,
        securityHeaders,
        contactClicks: CONTACT_CLICKS_SUPPORTED,
        shortLinks: SHORT_LINKS_SUPPORTED,
        disabled: true
      });
    }
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return { GET: handleRequest, HEAD: handleRequest, POST: handleRequest };
}
function GrowthEngineHandler(options) {
  const { brainApiUrl, brainApiKey, tursoUrl, tursoAuthToken } = options;
  const structuralLinks = options.structuralLinks === true;
  const securityHeaders = options.securityHeaders === true;
  const missing = [];
  if (!brainApiUrl?.trim()) missing.push("BRAIN_API_URL");
  if (!brainApiKey?.trim()) missing.push("BRAIN_API_KEY");
  if (!tursoUrl?.trim()) missing.push("TURSO_DATABASE_URL");
  if (!tursoAuthToken?.trim()) missing.push("TURSO_AUTH_TOKEN");
  if (missing.length > 0) {
    console.warn(
      `[GrowthEngine] SDK disabled \u2014 missing env vars: ${missing.join(", ")}. SDK features will return empty data.`
    );
    return createDisabledHandler(structuralLinks, securityHeaders);
  }
  const apiUrl = brainApiUrl;
  const apiKey = brainApiKey;
  const dbUrl = tursoUrl;
  const dbToken = tursoAuthToken;
  async function handleRequest(request) {
    const url = new URL(request.url);
    const route = resolveRoute(url.pathname);
    if (!route) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }
    if (route === "content") {
      return handleContent(request, dbUrl, dbToken);
    }
    if (route === "config") {
      return handleConfig(request, dbUrl, dbToken);
    }
    if (route.startsWith("jobs")) {
      return handleJobs(request, apiKey);
    }
    if (route === "analytics") {
      return handleAnalytics(request, dbUrl, dbToken);
    }
    if (route === "contact-click") {
      return handleContactClick(request, dbUrl, dbToken);
    }
    if (route.startsWith("go/")) {
      return handleGo(request, route.slice(3), dbUrl, dbToken);
    }
    if (route.startsWith("forms")) {
      return handleForms(request, dbUrl, dbToken, apiUrl, apiKey);
    }
    if (route.startsWith("crm")) {
      return handleCrm(request, dbUrl, dbToken);
    }
    if (route === "newsletter") {
      return handleNewsletter(request, dbUrl, dbToken);
    }
    if (route === "updates") {
      return handleUpdates(request, dbUrl, dbToken);
    }
    if (route === "variables") {
      return handleVariables(request, dbUrl, dbToken);
    }
    if (route === "sdk-status") {
      if (!isValidUrl2(apiUrl)) {
        return Response.json({
          sdkVersion: SDK_VERSION,
          structuralLinks,
          securityHeaders,
          contactClicks: CONTACT_CLICKS_SUPPORTED,
          shortLinks: SHORT_LINKS_SUPPORTED,
          error: "BRAIN_API_URL is not a valid URL"
        });
      }
      try {
        const res = await fetch(`${apiUrl}/api/sdk-versions`);
        const manifest = await res.json();
        return Response.json(
          {
            sdkVersion: SDK_VERSION,
            structuralLinks,
            securityHeaders,
            contactClicks: CONTACT_CLICKS_SUPPORTED,
            shortLinks: SHORT_LINKS_SUPPORTED,
            manifest
          },
          { status: res.status }
        );
      } catch (err) {
        console.error("[GrowthEngine] sdk-status fetch error:", err);
        return Response.json({
          sdkVersion: SDK_VERSION,
          structuralLinks,
          securityHeaders,
          contactClicks: CONTACT_CLICKS_SUPPORTED,
          shortLinks: SHORT_LINKS_SUPPORTED,
          error: "Unable to reach Brain API"
        });
      }
    }
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return {
    GET: handleRequest,
    HEAD: handleRequest,
    POST: handleRequest
  };
}

// src/jobs.ts
var EnqueueJobError = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.name = "EnqueueJobError";
    this.status = status;
  }
};
async function enqueueJob(input, options = {}) {
  if ("window" in globalThis) {
    throw new EnqueueJobError(
      "enqueueJob is server-only: it uses BRAIN_API_KEY and must never run in the browser",
      null
    );
  }
  const env = globalThis.process?.env;
  const brainApiUrl = (options.brainApiUrl ?? env?.BRAIN_API_URL)?.trim();
  const brainApiKey = (options.brainApiKey ?? env?.BRAIN_API_KEY)?.trim();
  if (!brainApiUrl || !brainApiKey) {
    throw new EnqueueJobError("enqueueJob requires BRAIN_API_URL and BRAIN_API_KEY", null);
  }
  let res;
  try {
    res = await fetch(`${brainApiUrl.replace(/\/+$/, "")}/api/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${brainApiKey}`,
        // Brain refuses key-authenticated job starts without this marker, which
        // closes the anonymous pass-through that SDKs before 0.1.113 exposed.
        "X-GE-Server-Enqueue": "1"
      },
      body: JSON.stringify({
        type: input.type,
        payload: input.payload ?? {},
        ...input.priority ? { priority: input.priority } : {}
      })
    });
  } catch (err) {
    console.error("[GrowthEngine] enqueueJob: request to Brain failed", { type: input.type }, err);
    throw new EnqueueJobError("Could not reach Brain to enqueue the job", null);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.jobId) {
    const message = data?.error ?? `Brain returned HTTP ${res.status}`;
    console.error("[GrowthEngine] enqueueJob failed", { type: input.type, status: res.status, message });
    throw new EnqueueJobError(message, res.status);
  }
  return { jobId: data.jobId, traceId: data.traceId ?? "", status: "queued" };
}
function triggerBlogGen(payload, options) {
  return enqueueJob({ type: "blog.generate", payload: { ...payload } }, options);
}
function triggerSocialSync(platforms, options) {
  return enqueueJob(
    { type: "social.sync", payload: platforms ? { platforms } : {} },
    options
  );
}

// src/queries/blog-redirects.ts
import { and as and6, eq as eq12, ne, or as or3 } from "drizzle-orm";
var ADDRESS_COLUMNS = {
  id: blogPosts.id,
  slug: blogPosts.slug,
  urlPath: blogPosts.urlPath,
  language: blogPosts.language,
  status: blogPosts.status,
  parentPostId: blogPosts.parentPostId
};
var missingTableLogged = false;
function isMissingRedirectsTable(err) {
  for (let e = err; e instanceof Error; e = e.cause) {
    if (/no such table:\s*"?blog_redirects"?/i.test(e.message)) return true;
  }
  return false;
}
function buildBlogPath(locale, defaultLocale, slug) {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return slug === void 0 ? `${prefix}/blog` : `${prefix}/blog/${encodeURIComponent(slug)}`;
}
function postPath(post, defaultLocale) {
  return buildBlogPath(post.language, defaultLocale, post.slug);
}
async function resolveBlogRedirect(db, slug, locale, opts) {
  const { defaultLocale } = opts;
  const requested = buildBlogPath(locale, defaultLocale, slug);
  const accept = (path, reason) => path === requested ? null : { path, reason };
  let row;
  try {
    const rows = await db.select().from(blogRedirects).where(and6(eq12(blogRedirects.language, locale), eq12(blogRedirects.slug, slug))).limit(1);
    row = rows[0];
  } catch (err) {
    if (!isMissingRedirectsTable(err)) {
      console.error("[blog-redirects] redirect lookup failed:", { slug, locale }, err);
      throw err;
    }
    if (!missingTableLogged) {
      missingTableLogged = true;
      console.error(
        "[blog-redirects] blog_redirects table missing; old-address redirects are off until the tenant database is migrated"
      );
    }
  }
  if (row?.targetPostId) {
    const [target] = await db.select(ADDRESS_COLUMNS).from(blogPosts).where(eq12(blogPosts.id, row.targetPostId)).limit(1);
    if (target?.status === "published") {
      return accept(postPath(target, defaultLocale), "redirect_row");
    }
  } else if (row?.targetPath) {
    const prefix = locale === defaultLocale ? "" : `/${locale}`;
    return accept(`${prefix}${row.targetPath}`, "redirect_row");
  }
  const [found] = await db.select(ADDRESS_COLUMNS).from(blogPosts).where(
    and6(
      or3(eq12(blogPosts.slug, slug), eq12(blogPosts.urlPath, slug)),
      eq12(blogPosts.status, "published"),
      ne(blogPosts.language, locale)
    )
  ).limit(1);
  if (!found) return null;
  const rootId = found.parentPostId ?? found.id;
  const [sibling] = await db.select(ADDRESS_COLUMNS).from(blogPosts).where(
    and6(
      or3(eq12(blogPosts.id, rootId), eq12(blogPosts.parentPostId, rootId)),
      eq12(blogPosts.status, "published"),
      eq12(blogPosts.language, locale)
    )
  ).limit(1);
  return accept(postPath(sibling ?? found, defaultLocale), "other_language_slug");
}

// src/queries/landing.ts
import { eq as eq13, desc as desc5 } from "drizzle-orm";
var MAX_LIMIT5 = 1e3;
function toPage2(row) {
  return withParsedKeywords(row);
}
async function getLandingPages(db, opts) {
  const limit = Math.min(opts?.limit && opts.limit > 0 ? opts.limit : MAX_LIMIT5, MAX_LIMIT5);
  const rows = await db.select().from(landingPages).where(eq13(landingPages.status, "published")).orderBy(desc5(landingPages.createdAt)).limit(limit).offset(opts?.offset ?? 0);
  return rows.map(toPage2);
}
async function getLandingPage(db, slug) {
  const rows = await db.select().from(landingPages).where(eq13(landingPages.slug, slug)).limit(1);
  const row = rows[0];
  if (!row || row.status !== "published") return null;
  return toPage2(row);
}

// src/queries/forms.ts
import { eq as eq14 } from "drizzle-orm";
function parseFormRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    fields: typeof row.fields === "string" ? JSON.parse(row.fields) : row.fields,
    settings: row.settings ? typeof row.settings === "string" ? JSON.parse(row.settings) : row.settings : null,
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}
async function getActiveForms(db) {
  const rows = await db.select().from(forms).where(eq14(forms.status, "active"));
  return rows.map(parseFormRow);
}
async function getFormBySlug(db, slug) {
  const rows = await db.select().from(forms).where(eq14(forms.slug, slug)).limit(1);
  const row = rows[0];
  if (!row) return null;
  return parseFormRow(row);
}

// src/robots.ts
async function fetchRobotsPolicy(options) {
  const brainApiUrl = options.brainApiUrl?.trim();
  const brainApiKey = options.brainApiKey?.trim();
  if (!brainApiUrl || !brainApiKey) return null;
  try {
    const url = `${brainApiUrl.replace(/\/+$/, "")}/api/sdk/robots-policy`;
    const init = {
      headers: { "x-api-key": brainApiKey },
      // Next.js data-cache hint — a policy flip reaches the live robots.txt
      // within this window. Ignored by plain fetch outside Next.
      next: { revalidate: options.revalidateSeconds ?? 300 }
    };
    const res = await fetch(url, init);
    if (!res.ok) {
      console.error(`[GrowthEngine] robots-policy fetch returned ${res.status}`);
      return null;
    }
    const data = await res.json();
    if (!data || typeof data !== "object" || !Array.isArray(data.bots)) return null;
    const aiCrawlers = data.aiCrawlers === "allow" || data.aiCrawlers === "block" ? data.aiCrawlers : null;
    return {
      aiCrawlers,
      bots: data.bots.filter((b) => typeof b === "string" && b.trim() !== "")
    };
  } catch (err) {
    console.error("[GrowthEngine] robots-policy fetch failed:", err);
    return null;
  }
}
function buildAiCrawlerRules(policy) {
  if (!policy || policy.aiCrawlers === null || policy.bots.length === 0) return [];
  if (policy.aiCrawlers === "allow") {
    return policy.bots.map((bot) => ({ userAgent: bot, allow: "/" }));
  }
  return policy.bots.map((bot) => ({ userAgent: bot, disallow: "/" }));
}
async function getAiCrawlerRules(options) {
  return buildAiCrawlerRules(await fetchRobotsPolicy(options));
}
export {
  BLOG_TOPIC_PATH,
  EnqueueJobError,
  GrowthEngineHandler,
  buildAiCrawlerRules,
  defaultBookingWording,
  enqueueJob,
  fetchRobotsPolicy,
  getActiveForms,
  getAiCrawlerRules,
  getAuthorPosts,
  getBlogAuthor,
  getBlogAuthorById,
  getBlogAuthors,
  getBlogPost,
  getBlogPostCount,
  getBlogPosts,
  getBlogTopic,
  getBlogTopics,
  getBlogTopicsForPost,
  getBookingCallToAction,
  getBusinessConfig,
  getClientDb,
  getFormBySlug,
  getLandingPage,
  getLandingPages,
  getNewsletterIssue,
  getNewsletterIssueCount,
  getNewsletterIssues,
  getRelatedPosts,
  resolveBlogRedirect,
  triggerBlogGen,
  triggerSocialSync
};
//# sourceMappingURL=index.js.map