export function contentSitemap(records, origin) {
  return records
    .filter((p) => !p.isDemo)
    .flatMap((p) => {
      const path = "/projects/" + encodeURIComponent(p.slug),
        en = origin + path,
        sw = en + "?lang=sw",
        languages = { en, sw, "x-default": en };
      return [
        { url: en, alternates: { languages } },
        { url: sw, alternates: { languages } },
      ];
    });
}
