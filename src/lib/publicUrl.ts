/** Resolve a file in public/ for both the custom domain and the GitHub project URL. */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}
