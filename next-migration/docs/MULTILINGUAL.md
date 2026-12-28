# Multilingual content

English uses the existing URLs. French, German and Spanish use /fr, /de and /es. Main-page dictionaries live in lib/i18n/fr.json, de.json and es.json. Keys match normalized English text. Technical identifiers, form field values, API paths and asset URLs are excluded from text localization.

The initial article selection uses fresh GA4 screenPageViews for www.coolyne.com, 2026-10-24 through 2026-11-20. See lib/i18n/routes.json. Initial translations were generated automatically and checked for terminology and numeric preservation. Native-language editorial review is pending.

Sanity postTranslation documents reference the English article and store locale, title, excerpt, body, SEO, status and the English source revision. Images are inherited from the English article. Published translations appear in localized lists, language alternates and the sitemap. Blog and sitemap edge cache entries are fresh for 60 seconds and can be retained for up to 30 minutes with background refresh; stable catalog and home pages are fresh for 300 seconds. Small Sanity reads are cached for 15–30 seconds. Studio validation warns when the English source revision changes and rejects duplicate article/language pairs.

Localized blog indexes list the complete article catalog. A published Sanity translation provides the card title and excerpt and links to the translated article. While a full translation is pending, the card takes its title and excerpt from the locale dictionary and links to the English article with a localized “Read in English” label. Missing dictionary entries fall back to their source text.

Every new official blog article ships in English, French, German, and Spanish. Prepare the complete article body, title, excerpt, search and social metadata, and applicable image alt text and captions in each language before publishing. Preserve the source headings, links, tables, media references, numbers, and units. Use the existing Sanity post and postTranslation types. Check the four public article URLs and corresponding blog indexes, reciprocal hreflang, canonical tags and sitemap entries before closing the release. Request an explicit exception if the user wants a new article published in English alone.

For a new release, use the Markdown importer with --dry-run to prepare the English Sanity document. Supply a JSON array to scripts/publish-localized-articles.mjs. Each entry contains source, createSource, and translations. Set createSource to true for a new English source. Provide one translated object per locale with title, excerpt, body, and seo. The localized canonical URL belongs in seo.canonicalUrl. Run the script once to validate and dry-run all mutations, then run with --publish. The script publishes the new source and the three translations together for each article and reads all four back.

To prepare known dictionary content as drafts, set SANITY_WRITE_TOKEN in the process environment and run:
node scripts/prepare-post-translations.mjs --slug=article-slug --write

Use --publish when ready for publication. Existing translations require --refresh to replace them. The importer stops on missing dictionary entries so newly added text can be translated before publication. Editing existing translations directly through the Sanity schema does not require a frontend deployment.

Run browser regression checks against a local or deployed build:
node scripts/check-multilingual.mjs
Set I18N_TEST_URL to change the base URL. The script verifies rendering, metadata, language links, unsupported routes, request-header isolation and sitemap entries.

Translation payloads are partitioned by page in lib/i18n/page-keys.json. Run node scripts/collect-translation-keys.mjs after changing English copy or dictionaries. I18N_SOURCE_URL can point to a local English build when preparing a frontend copy change. This keeps browser dictionaries small while preserving shared form, navigation and dialog vocabulary.
