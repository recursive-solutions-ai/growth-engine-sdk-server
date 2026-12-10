import * as _libsql_client from '@libsql/client';
import * as drizzle_orm_libsql from 'drizzle-orm/libsql';
import * as schema from '@growth-engine/types/schema';
import { JobTriggerResponse, BlogGeneratePayload, SocialSyncPayload, BlogPost, BlogAuthor, Page, Form, BusinessConfig, RobotsPolicyResponse } from '@growth-engine/types';
import { BlogTopic, RankRelatedOptions } from '@growth-engine/types/blog-linking';
export { BLOG_TOPIC_PATH, BlogTopic } from '@growth-engine/types/blog-linking';
import { BookingPostContext, BookingCallToAction } from '@growth-engine/types/booking-cta';
export { BookingCallToAction, defaultBookingWording } from '@growth-engine/types/booking-cta';

interface GrowthEngineHandlerOptions {
    brainApiUrl: string | undefined;
    brainApiKey: string | undefined;
    tursoUrl: string | undefined;
    tursoAuthToken: string | undefined;
    /**
     * Does THIS repo's blog actually render the structural internal links —
     * `RelatedArticles` + `TopicChips` on the post page and a working
     * `/blog/topic/[slug]` route?
     *
     * The SDK cannot know: those live in the site's own templates, and bumping
     * `@growth-engine/sdk-{client,server}` ports none of them. So the repo
     * declares it, `/api/rs/sdk-status` reports it, and Brain's orphan check
     * gates on that instead of on the version number. Leave it unset (or false)
     * until the templates are wired — Brain fails closed and counts body links
     * only, which over-reports orphans rather than hiding a blog where every
     * post is a true orphan.
     */
    structuralLinks?: boolean;
    /**
     * Does THIS repo's `next.config.ts` send the SDK's security headers
     * (`securityHeaders()` from `@growth-engine/sdk-server/security-headers`)?
     * Declared by the repo and reported by `/api/rs/sdk-status`, the same way
     * `structuralLinks` is: a site that has only bumped the dependency sends
     * nothing, so absent or false means "not upgraded".
     */
    securityHeaders?: boolean;
}
declare function GrowthEngineHandler(options: GrowthEngineHandlerOptions): {
    GET: (request: Request) => Promise<Response>;
    HEAD: (request: Request) => Promise<Response>;
    POST: (request: Request) => Promise<Response>;
};

declare function getClientDb(url: string, authToken: string): drizzle_orm_libsql.LibSQLDatabase<typeof schema> & {
    $client: _libsql_client.Client;
};

/** Job types a client site may enqueue. Brain enforces its own allowlist too. */
type SdkJobType = 'blog.generate' | 'social.sync';
interface EnqueueJobInput {
    type: SdkJobType;
    payload?: Record<string, unknown> | undefined;
    priority?: 'urgent' | 'background' | undefined;
}
interface EnqueueJobOptions {
    /** Defaults to process.env.BRAIN_API_URL. */
    brainApiUrl?: string | undefined;
    /** Defaults to process.env.BRAIN_API_KEY. */
    brainApiKey?: string | undefined;
}
declare class EnqueueJobError extends Error {
    readonly status: number | null;
    constructor(message: string, status: number | null);
}
declare function enqueueJob(input: EnqueueJobInput, options?: EnqueueJobOptions): Promise<JobTriggerResponse>;
/** Server-side replacement for sdk-client's removed `triggerBlogGen`. */
declare function triggerBlogGen(payload: BlogGeneratePayload, options?: EnqueueJobOptions): Promise<JobTriggerResponse>;
/** Server-side replacement for sdk-client's removed `triggerSocialSync`. */
declare function triggerSocialSync(platforms?: SocialSyncPayload['platforms'], options?: EnqueueJobOptions): Promise<JobTriggerResponse>;

type ClientDb = ReturnType<typeof getClientDb>;
interface GetBlogPostsOptions {
    locale?: string | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
}
declare function getBlogPosts(db: ClientDb, opts?: GetBlogPostsOptions): Promise<BlogPost[]>;
declare function getBlogPost(db: ClientDb, slug: string, locale?: string | undefined): Promise<BlogPost | null>;
declare function getBlogPostCount(db: ClientDb, locale?: string | undefined): Promise<number>;
declare function getBlogAuthors(db: ClientDb): Promise<BlogAuthor[]>;
declare function getBlogAuthor(db: ClientDb, slug: string): Promise<BlogAuthor | null>;
declare function getBlogAuthorById(db: ClientDb, id: string): Promise<BlogAuthor | null>;
declare function getAuthorPosts(db: ClientDb, authorSlug: string, opts?: {
    locale?: string | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
}): Promise<BlogPost[]>;

interface GetRelatedPostsOptions extends RankRelatedOptions {
    /** Defaults to the post's own language. */
    locale?: string | undefined;
}
/**
 * The related-articles block for `post`: 3–5 published posts in the same
 * language, best keyword match first, newest posts filling the rest.
 */
declare function getRelatedPosts(db: ClientDb, post: Pick<BlogPost, 'id' | 'slug' | 'title' | 'content' | 'keywords' | 'language' | 'createdAt'>, opts?: GetRelatedPostsOptions): Promise<BlogPost[]>;
/** Every topic hub for a language: keywords shared by two or more published posts. */
declare function getBlogTopics(db: ClientDb, locale?: string): Promise<BlogTopic[]>;
/** The hubs one post belongs to, for its "Filed under" row. */
declare function getBlogTopicsForPost(db: ClientDb, post: Pick<BlogPost, 'slug' | 'language'>): Promise<BlogTopic[]>;
interface BlogTopicPage {
    topic: BlogTopic;
    /** The hub's posts, newest first, as full rows for the card grid. */
    posts: BlogPost[];
}
/** One hub page, or null when no keyword with that slug is shared by enough posts. */
declare function getBlogTopic(db: ClientDb, slug: string, locale?: string): Promise<BlogTopicPage | null>;
/**
 * Where the "Book a call" box under every post sends the reader. The owner's
 * own booking link (mirrored from the portal's business settings into this
 * tenant's `business_config.contact` JSON) wins outright; otherwise it is built
 * from the same real destinations the landing-page writer sees — active forms,
 * then the business phone, then its email — and chosen by the same rule. Null
 * when the business has published none of them, in which case the template
 * hides the slot.
 *
 * The owner controls the box itself (`contact.bookingCta`, mirrored from the
 * portal next to the booking link): switched off, this returns null so every
 * template hides it; with their own wording, the result carries `buttonLabel`
 * and `lead`, which the template prefers over its dictionary default.
 */
declare function getBookingCallToAction(db: ClientDb, 
/**
 * The post the box sits under. When given, the box points at the registered
 * destination (or hosted form) whose intent words match the post (a party
 * post → the party enquiry, with that destination's own button text), and
 * falls back to the primary below. Optional: older templates pass nothing.
 */
post?: BookingPostContext | null): Promise<BookingCallToAction | null>;

type BlogRedirectResolution = {
    /** Full site path including the locale prefix (none for the default locale). */
    path: string;
    reason: 'redirect_row' | 'other_language_slug';
};
interface ResolveBlogRedirectOptions {
    /** The site's default language: its blog lives at `/blog/<slug>` with no prefix. */
    defaultLocale: string;
}
/**
 * Where an old or wrong blog address should go. Call ONLY after `getBlogPost` missed (a live
 * post always wins). Returns null when nothing is known, so the page 404s as before.
 *
 * 1. `blog_redirects` row for (locale, slug): its live target post, or its `targetPath`.
 * 2. No row: a published post with this slug in another language (a wrong-language address)
 *    -> its published translation in the requested locale, else its own address.
 */
declare function resolveBlogRedirect(db: ClientDb, slug: string, locale: string, opts: ResolveBlogRedirectOptions): Promise<BlogRedirectResolution | null>;

interface GetLandingPagesOptions {
    limit?: number | undefined;
    offset?: number | undefined;
}
declare function getLandingPages(db: ClientDb, opts?: GetLandingPagesOptions): Promise<Page[]>;
declare function getLandingPage(db: ClientDb, slug: string): Promise<Page | null>;

declare function getActiveForms(db: ClientDb): Promise<Form[]>;
declare function getFormBySlug(db: ClientDb, slug: string): Promise<Form | null>;

declare function getBusinessConfig(db: ClientDb): Promise<BusinessConfig | null>;

/**
 * The public-safe projection of a newsletter issue. Sender config, scheduling
 * internals, and per-recipient counts are deliberately excluded — the client
 * site only ever sees what belongs on a published archive page.
 */
interface PublicNewsletterIssue {
    id: string;
    slug: string;
    subject: string;
    previewText: string | null;
    content: string;
    sentAt: Date | null;
}
interface GetNewsletterIssuesOptions {
    limit?: number | undefined;
    offset?: number | undefined;
}
declare function getNewsletterIssues(db: ClientDb, opts?: GetNewsletterIssuesOptions): Promise<PublicNewsletterIssue[]>;
declare function getNewsletterIssue(db: ClientDb, slug: string): Promise<PublicNewsletterIssue | null>;
declare function getNewsletterIssueCount(db: ClientDb): Promise<number>;

interface GetAiCrawlerRulesOptions {
    /** The Brain instance URL — pass process.env.BRAIN_API_URL. */
    brainApiUrl: string | undefined;
    /** The tenant API key — pass process.env.BRAIN_API_KEY. */
    brainApiKey: string | undefined;
    /** Next.js data-cache revalidate window in seconds (default 300). */
    revalidateSeconds?: number;
}
/** One robots.txt rule group, shaped to spread into MetadataRoute.Robots.rules. */
interface AiCrawlerRule {
    userAgent: string;
    allow?: string;
    disallow?: string;
}
/** Fetch the tenant's AI-crawler policy from the Brain. Null on any failure. */
declare function fetchRobotsPolicy(options: GetAiCrawlerRulesOptions): Promise<RobotsPolicyResponse | null>;
/**
 * PURE. Turn a policy into explicit per-bot robots.txt rule groups. A specific
 * `User-agent` group overrides any blanket `User-agent: *` rules, which is what
 * makes the policy authoritative for these bots. No policy (or no valid data)
 * → no extra rules, preserving the site's default robots behavior.
 */
declare function buildAiCrawlerRules(policy: RobotsPolicyResponse | null): AiCrawlerRule[];
/**
 * The one-call form for a client site's robots.ts: fetch the tenant policy and
 * return the rule groups to append after the default `*` rule. Returns `[]`
 * whenever no policy is set or anything fails.
 *
 *   const aiRules = await getAiCrawlerRules({
 *     brainApiUrl: process.env.BRAIN_API_URL,
 *     brainApiKey: process.env.BRAIN_API_KEY,
 *   })
 *   return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }, ...aiRules], ... }
 */
declare function getAiCrawlerRules(options: GetAiCrawlerRulesOptions): Promise<AiCrawlerRule[]>;

export { type AiCrawlerRule, type BlogRedirectResolution, type BlogTopicPage, type ClientDb, EnqueueJobError, type EnqueueJobInput, type EnqueueJobOptions, type GetAiCrawlerRulesOptions, type GetBlogPostsOptions, type GetLandingPagesOptions, type GetNewsletterIssuesOptions, type GetRelatedPostsOptions, GrowthEngineHandler, type GrowthEngineHandlerOptions, type PublicNewsletterIssue, type ResolveBlogRedirectOptions, type SdkJobType, buildAiCrawlerRules, enqueueJob, fetchRobotsPolicy, getActiveForms, getAiCrawlerRules, getAuthorPosts, getBlogAuthor, getBlogAuthorById, getBlogAuthors, getBlogPost, getBlogPostCount, getBlogPosts, getBlogTopic, getBlogTopics, getBlogTopicsForPost, getBookingCallToAction, getBusinessConfig, getClientDb, getFormBySlug, getLandingPage, getLandingPages, getNewsletterIssue, getNewsletterIssueCount, getNewsletterIssues, getRelatedPosts, resolveBlogRedirect, triggerBlogGen, triggerSocialSync };
