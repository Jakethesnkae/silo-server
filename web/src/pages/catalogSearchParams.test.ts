import { expect, it } from "vitest";

import {
  buildAllLibrariesHref,
  buildCatalogFilterSearchParams,
  buildCatalogQueryUpdateHref,
  isCatalogSearchLanding,
  parseCatalogSearchParams,
} from "./catalogSearchParams";

const parse = (href: string) => parseCatalogSearchParams(new URL(href, "http://silo").searchParams);

it("lists every library, and still does once its filters are cleared", () => {
  const state = parse(buildAllLibrariesHref());
  expect(isCatalogSearchLanding(state)).toBe(false);
  expect(state.query_definition.library_ids).toEqual([]);
  expect(state.query_definition.media_scope).toBeUndefined();

  const refiltered = buildCatalogFilterSearchParams(state);
  expect(isCatalogSearchLanding(parseCatalogSearchParams(refiltered))).toBe(false);
});

it("leaves All Libraries for an ordinary search when text is typed", () => {
  const search = parse(buildCatalogQueryUpdateHref(parse(buildAllLibrariesHref()), "dune"));
  expect(search.q).toBe("dune");
  expect(search.browse_all).toBe(false);
  expect(isCatalogSearchLanding(parse("/catalog?source=query"))).toBe(true);
});
