import { redirect } from "next/navigation";

import { routing } from "@/i18n/routing";

/**
 * `/` redirige al locale por defecto. Los demás locales se sirven desde
 * `app/[locale]/...` automáticamente.
 */
export default function RootRedirect() {
  redirect(`/${routing.defaultLocale}`);
}
