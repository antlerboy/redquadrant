import evidence from "../../content/practice-evidence.json";

export const { groups, records } = evidence;
export type CaseStudy = (typeof records)[number];

export function casePath(record: CaseStudy) {
  return `/practice-evidence/${record.slug}/`;
}

export function casesForPath(path: string) {
  return records.filter(record => record.routes.includes(path));
}
