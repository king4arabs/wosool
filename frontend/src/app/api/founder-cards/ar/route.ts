import { editorialDirectory } from "@/lib/editorial-directory"

export const dynamic = "force-static"

export function GET() {
  return Response.json({ data: editorialDirectory("ar") })
}
