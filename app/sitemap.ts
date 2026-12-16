import { paths } from "../components/catalog";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", ...paths.map((p) => "/" + p + "/")].map((path) => ({
    url: "https://nevilachat.com" + path,
  }));
}
