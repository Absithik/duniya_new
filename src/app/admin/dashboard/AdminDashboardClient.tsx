"use client";

import { useState, useTransition } from "react";
import { Inquiry } from "@/types";
import { updateStatus, removeInquiry } from "@/actions/admin";
import { Trash2, ChevronDown, RefreshCw } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  New: "bg-brand-blue-soft text-brand-accent border border-brand-blue-medium",
  Contacted: "bg-orange-50 text-orange-600 border border-orange-200",
  Enrolled: "bg-brand-green-light text-green-700 border border-green-200",
};

export default function AdminDashboardClient({
  inquiries: initial,
}: {
  inquiries: Inquiry[];
}) {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [isPending, startTransition] = useTransition();

  const filtered = inquiries.filter((i) => {
    const matchesSearch =
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.whatsappNumber.includes(search) ||
      i.programInterest.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || i.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleStatusChange = (id: string, newStatus: "New" | "Contacted" | "Enrolled") => {
    startTransition(async () => {
      const ok = await updateStatus(id, newStatus);
      if (ok) {
        setInquiries((prev) =>
          prev.map((i) => (i.id === id || i._id === id ? { ...i, status: newStatus } : i))
        );
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    startTransition(async () => {
      const ok = await removeInquiry(id);
      if (ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id && i._id !== id));
      }
    });
  };

  return (
    <div className="bg-white border border-brand-blue-medium rounded-2xl overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-brand-blue-medium">
        <input
          type="text"
          placeholder="Search by name, phone, or program…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:max-w-xs px-3 py-2 text-xs font-body border border-brand-blue-medium rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 text-brand-text-primary placeholder:text-brand-text-secondary/50"
        />
        <div className="flex gap-2 flex-wrap">
          {["All", "New", "Contacted", "Enrolled"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors font-headings uppercase tracking-wider ${
                filter === s
                  ? "bg-brand-accent text-white"
                  : "border border-brand-blue-medium text-brand-text-secondary hover:border-brand-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-body">
          <thead>
            <tr className="bg-gray-50 border-b border-brand-blue-medium">
              {["Date", "Name", "Phone", "Program", "Level", "Goal", "Status", "Actions"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-headings font-bold text-[10px] uppercase tracking-widest text-brand-text-secondary whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-blue-soft">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-brand-text-secondary">
                  No inquiries found.
                </td>
              </tr>
            ) : (
              filtered.map((inq) => {
                const id = (inq.id || inq._id) as string;
                return (
                  <tr key={id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-brand-text-secondary">
                      {new Date(inq.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "2-digit",
                      })}
                    </td>
                    <td className="px-4 py-3 font-semibold text-brand-text-primary whitespace-nowrap">
                      {inq.name}
                    </td>
                    <td className="px-4 py-3 text-brand-text-secondary whitespace-nowrap">
                      {inq.whatsappNumber}
                    </td>
                    <td className="px-4 py-3 text-brand-text-secondary max-w-[160px] truncate">
                      {inq.programInterest}
                    </td>
                    <td className="px-4 py-3 text-brand-text-secondary max-w-[140px] truncate">
                      {inq.currentLevel}
                    </td>
                    <td className="px-4 py-3 text-brand-text-secondary max-w-[160px] truncate">
                      {inq.learningGoal}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleStatusChange(id, e.target.value as "New" | "Contacted" | "Enrolled")
                        }
                        disabled={isPending}
                        className={`text-[10px] font-bold px-2 py-1 rounded-lg border font-headings uppercase tracking-wider cursor-pointer appearance-none focus:outline-none ${STATUS_COLORS[inq.status]}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Enrolled">Enrolled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDelete(id)}
                        disabled={isPending}
                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 border-t border-brand-blue-medium flex items-center justify-between text-[11px] font-body text-brand-text-secondary">
        <span>Showing {filtered.length} of {inquiries.length} inquiries</span>
        {isPending && (
          <span className="flex items-center gap-1.5 text-brand-accent">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Updating…
          </span>
        )}
      </div>
    </div>
  );
}
