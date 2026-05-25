import { fetchAllInquiries, updateStatus, removeInquiry } from "@/actions/admin";
import { Inquiry } from "@/types";
import AdminDashboardClient from "./AdminDashboardClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | Knowledge Duniya",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const inquiries = await fetchAllInquiries();

  const stats = {
    total: inquiries.length,
    newCount: inquiries.filter((i) => i.status === "New").length,
    contacted: inquiries.filter((i) => i.status === "Contacted").length,
    enrolled: inquiries.filter((i) => i.status === "Enrolled").length,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-headings text-2xl font-extrabold text-brand-text-primary">
              Admin Dashboard
            </h1>
            <p className="font-body text-sm text-brand-text-secondary">
              Manage all student learning inquiries
            </p>
          </div>
          <a
            href="/api/admin/export-csv"
            className="inline-flex items-center gap-2 px-4 py-2.5 font-headings font-bold text-xs uppercase tracking-wider text-white bg-brand-accent hover:bg-blue-700 rounded-xl transition-colors shadow-sm"
          >
            Export CSV
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Inquiries", value: stats.total, color: "text-brand-text-primary" },
            { label: "New", value: stats.newCount, color: "text-brand-accent" },
            { label: "Contacted", value: stats.contacted, color: "text-orange-500" },
            { label: "Enrolled", value: stats.enrolled, color: "text-green-600" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-brand-blue-medium rounded-2xl p-5 text-center shadow-sm">
              <div className={`font-headings text-3xl font-extrabold ${stat.color}`}>{stat.value}</div>
              <div className="font-body text-xs text-brand-text-secondary mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Client-side table for status updates */}
        <AdminDashboardClient inquiries={inquiries} />
      </div>
    </div>
  );
}
