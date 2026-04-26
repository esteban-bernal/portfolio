import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

// Helpers conscientes de locale: úsalos en lugar de los nativos de Next
// para que las URLs respeten el prefijo /en cuando toque.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
