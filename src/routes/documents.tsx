import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { FileText, Download, Eye, Search, Filter, Upload, FolderOpen, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/documents")({
  component: DocumentsPage,
  head: () => ({
    meta: [
      { title: "Documents — FuelOptiChain AI" },
      { name: "description", content: "Manage shipping documents, invoices, and compliance records" },
    ],
  }),
});

const documents = [
  { id: "DOC-2401", name: "Bill of Lading - #AB045861", type: "BOL", category: "Shipping", size: "245 KB", date: "12 Sep, 2025", status: "verified" },
  { id: "DOC-2402", name: "Commercial Invoice - TNA Groups", type: "Invoice", category: "Finance", size: "189 KB", date: "12 Sep, 2025", status: "verified" },
  { id: "DOC-2403", name: "Customs Declaration - Export DE", type: "Customs", category: "Compliance", size: "512 KB", date: "10 Sep, 2025", status: "pending" },
  { id: "DOC-2404", name: "Insurance Certificate - Fleet Q3", type: "Insurance", category: "Legal", size: "1.2 MB", date: "01 Sep, 2025", status: "verified" },
  { id: "DOC-2405", name: "Vehicle Inspection Report - T-42", type: "Inspection", category: "Maintenance", size: "890 KB", date: "28 Aug, 2025", status: "verified" },
  { id: "DOC-2406", name: "Delivery Receipt - #BC022341", type: "Receipt", category: "Shipping", size: "156 KB", date: "25 Aug, 2025", status: "pending" },
  { id: "DOC-2407", name: "Fuel Tax Report - August 2025", type: "Tax", category: "Finance", size: "2.1 MB", date: "01 Sep, 2025", status: "draft" },
  { id: "DOC-2408", name: "Driver License Renewal - DRV-004", type: "License", category: "Compliance", size: "340 KB", date: "15 Aug, 2025", status: "expired" },
];

const categories = ["All", "Shipping", "Finance", "Compliance", "Legal", "Maintenance"];

function DocStatus({ status }: { status: string }) {
  const cls =
    status === "verified" ? "badge-completed" :
    status === "pending" ? "badge-pending" :
    status === "draft" ? "badge-transit" :
    "bg-destructive/20 text-destructive";
  return <span className={`badge-status ${cls}`}>{status}</span>;
}

function CategoryIcon({ category }: { category: string }) {
  const colors: Record<string, string> = {
    Shipping: "bg-chart-3/20 text-chart-3",
    Finance: "bg-primary/20 text-primary",
    Compliance: "bg-warning/20 text-warning",
    Legal: "bg-chart-5/20 text-chart-5",
    Maintenance: "bg-success/20 text-success",
  };
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${colors[category] || "bg-accent text-muted-foreground"}`}>
      <FolderOpen className="w-3.5 h-3.5" />
    </span>
  );
}

function DocumentsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Documents" value="3,847" change="+142" changeType="up" subtitle="this month" />
          <StatCard title="Pending Review" value="89" change="-12" changeType="up" subtitle="decreased" />
          <StatCard title="Compliance Rate" value="96.4%" change="+2.1%" changeType="up" subtitle="vs last quarter" />
          <StatCard title="Expired" value="7" change="+2" changeType="down" subtitle="needs attention" />
        </div>

        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-foreground font-semibold text-lg">Document Library</h2>
              <p className="text-xs text-muted-foreground mt-0.5">BOLs, invoices, compliance records, and inspection reports</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-surface rounded-lg px-3 py-1.5">
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <input className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none w-40" placeholder="Search documents..." />
              </div>
              <button className="p-2 rounded-lg bg-surface hover:bg-accent transition-colors">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
              <button className="flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-medium px-3 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                Upload
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-4">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                  i === 0 ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Document</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Type</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Category</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Size</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Date</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Status</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <CategoryIcon category={doc.category} />
                        <div>
                          <p className="text-foreground font-medium text-xs">{doc.name}</p>
                          <p className="text-muted-foreground text-[10px]">{doc.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-foreground">{doc.type}</td>
                    <td className="py-3 text-xs text-muted-foreground">{doc.category}</td>
                    <td className="py-3 text-xs text-muted-foreground">{doc.size}</td>
                    <td className="py-3 text-xs text-muted-foreground">{doc.date}</td>
                    <td className="py-3"><DocStatus status={doc.status} /></td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded hover:bg-accent transition-colors"><Eye className="w-3.5 h-3.5 text-muted-foreground" /></button>
                        <button className="p-1.5 rounded hover:bg-accent transition-colors"><Download className="w-3.5 h-3.5 text-muted-foreground" /></button>
                        <button className="p-1.5 rounded hover:bg-accent transition-colors"><MoreHorizontal className="w-3.5 h-3.5 text-muted-foreground" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
