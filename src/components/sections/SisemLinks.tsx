import { sisem } from "@/content/sisem";
import { TbArrowUpRight } from "react-icons/tb";

export function SisemLinks({ es }: { es: boolean }) {
  return (
    <>
      {[
        [sisem.site, es ? "Sitio de SISEM" : "SISEM website"],
        [sisem.store, es ? "Tienda SISEM" : "SISEM store"],
        [sisem.app, "Seguringo"],
      ].map(([href, label]) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4">
          {label}<TbArrowUpRight aria-hidden />
        </a>
      ))}
    </>
  );
}
