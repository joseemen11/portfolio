
import { renderShareImage } from "../share-image";

export const dynamic = "force-static";

export function GET() {
  return renderShareImage("es");
}
