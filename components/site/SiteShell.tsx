import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import TopBar from "@/components/desktop/TopBar";
import "@/components/desktop/desktop.css";
import "./documents.css";

export default function SiteShell({ page, tools, children }: {
  page: "Résumé" | "Reading view";
  tools?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="machine document-desk">
      <TopBar page={page} />
      <main id="main" tabIndex={-1} className="document-surface">
        <div className="document-frame">
          <div className="document-toolbar no-print">
            <span><FileText size={16} />{page === "Résumé" ? "résumé" : "portfolio"}</span>
            {tools}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
