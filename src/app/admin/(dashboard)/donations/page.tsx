"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineGift,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowDownTray,
  HiOutlinePlus,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineBanknotes,
  HiOutlineBuildingStorefront,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import DataTable, { type Column } from "@/components/admin/DataTable";
import Pagination from "@/components/admin/Pagination";
import EmptyState from "@/components/admin/EmptyState";
import Modal from "@/components/admin/Modal";
import StatsCard from "@/components/admin/StatsCard";
import BarChart from "@/components/admin/BarChart";

const CHARITY_RATE = 0.0015;

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface Donation {
  id: number;
  merchant_id: number;
  business_name: string | null;
  donation_amount: number;
  processing_volume: number;
  charity_name: string;
  month: number;
  year: number;
  notes: string | null;
  created_at: string;
  [key: string]: unknown;
}

interface Merchant {
  id: number;
  business_name: string;
}

interface DonationForm {
  merchant_id: string;
  donation_amount: string;
  processing_volume: string;
  charity_name: string;
  month: string;
  year: string;
  notes: string;
  auto_calculate: boolean;
}

const emptyForm: DonationForm = {
  merchant_id: "",
  donation_amount: "",
  processing_volume: "",
  charity_name: "General Fund",
  month: String(new Date().getMonth() + 1),
  year: String(new Date().getFullYear()),
  notes: "",
  auto_calculate: true,
};

export default function DonationsPage() {
  const { token } = useAdminAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [monthFilter, setMonthFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [summary, setSummary] = useState({ totalDonated: 0, avgPerMerchant: 0 });

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<DonationForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [chartData, setChartData] = useState<{ label: string; value: number }[]>([]);

  const fetchDonations = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (search) params.set("search", search);
      if (monthFilter) params.set("month", monthFilter);
      if (yearFilter) params.set("year", yearFilter);

      const res = await fetch(`/api/admin/donations?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setDonations(data.donations);
      setTotalPages(data.totalPages);
      setTotal(data.total);
      setSummary(data.summary);
    } catch (err) {
      console.error("Error fetching donations:", err);
    } finally {
      setLoading(false);
    }
  }, [token, page, search, monthFilter, yearFilter]);

  const fetchMerchants = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/admin/merchants?limit=100", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      setMerchants(data.merchants ?? []);
    } catch {
      // non-critical
    }
  }, [token]);

  const fetchChartData = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/impact");
      if (!res.ok) return;
      const data = await res.json();
      setChartData(
        (data.monthlyTrend ?? []).map((t: { label: string; total: number }) => ({
          label: t.label,
          value: t.total,
        }))
      );
    } catch {
      // non-critical
    }
  }, [token]);

  useEffect(() => { fetchDonations(); }, [fetchDonations]);
  useEffect(() => { fetchMerchants(); }, [fetchMerchants]);
  useEffect(() => { fetchChartData(); }, [fetchChartData]);

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

  const fmtShort = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  };

  const handleOpenEdit = (donation: Donation) => {
    setEditingId(donation.id);
    setForm({
      merchant_id: String(donation.merchant_id),
      donation_amount: String(donation.donation_amount),
      processing_volume: String(donation.processing_volume),
      charity_name: donation.charity_name,
      month: String(donation.month),
      year: String(donation.year),
      notes: donation.notes ?? "",
      auto_calculate: false,
    });
    setError("");
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError("");

    try {
      const payload: Record<string, unknown> = {
        merchant_id: parseInt(form.merchant_id, 10),
        month: parseInt(form.month, 10),
        year: parseInt(form.year, 10),
        charity_name: form.charity_name.trim() || "General Fund",
        notes: form.notes.trim() || null,
        auto_calculate: form.auto_calculate,
      };

      if (form.auto_calculate) {
        payload.processing_volume = parseFloat(form.processing_volume);
      } else {
        payload.donation_amount = parseFloat(form.donation_amount);
        payload.processing_volume = parseFloat(form.processing_volume) || 0;
      }

      const url = editingId
        ? `/api/admin/donations/${editingId}`
        : "/api/admin/donations";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setShowModal(false);
      fetchDonations();
      fetchChartData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!token || !deletingId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/donations/${deletingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete failed");
      setShowDeleteModal(false);
      setDeletingId(null);
      fetchDonations();
      fetchChartData();
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/admin/donations/export", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `donations-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Export error:", err);
    }
  };

  const computedAmount = form.auto_calculate && form.processing_volume
    ? (Math.round(parseFloat(form.processing_volume || "0") * CHARITY_RATE * 100) / 100).toFixed(2)
    : "";

  const currentYears = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i);

  const columns: Column<Donation>[] = [
    {
      key: "month",
      label: "Period",
      render: (item) => (
        <span className="text-sm text-gray-700 whitespace-nowrap">
          {MONTH_NAMES[item.month - 1]?.slice(0, 3)} {item.year}
        </span>
      ),
    },
    {
      key: "business_name",
      label: "Business",
      render: (item) => (
        <span className="font-medium text-gray-900 text-sm">
          {item.business_name ?? `Merchant #${item.merchant_id}`}
        </span>
      ),
    },
    {
      key: "charity_name",
      label: "Charity",
      render: (item) => (
        <span className="text-sm text-gray-600">{item.charity_name}</span>
      ),
    },
    {
      key: "processing_volume",
      label: "Volume",
      render: (item) => (
        <span className="text-sm text-gray-600">
          {item.processing_volume > 0 ? fmtShort(item.processing_volume) : "—"}
        </span>
      ),
    },
    {
      key: "donation_amount",
      label: "Donation",
      render: (item) => (
        <span className="font-semibold text-emerald-600 text-sm">
          {fmt(item.donation_amount)}
        </span>
      ),
    },
    {
      key: "actions",
      label: "",
      render: (item) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); handleOpenEdit(item); }}
            className="p-1.5 text-gray-400 hover:text-primary rounded-lg hover:bg-gray-50 transition-colors"
            title="Edit"
          >
            <HiOutlinePencilSquare className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setDeletingId(item.id); setShowDeleteModal(true); }}
            className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-50 transition-colors"
            title="Delete"
          >
            <HiOutlineTrash className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Donations</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track merchant donations and charitable impact
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <HiOutlineArrowDownTray className="w-4 h-4" />
            Export
          </button>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Donation
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard
          title="Total Donated"
          value={fmt(summary.totalDonated)}
          icon={<HiOutlineBanknotes className="w-6 h-6" />}
        />
        <StatsCard
          title="Avg Per Merchant"
          value={fmt(summary.avgPerMerchant)}
          icon={<HiOutlineBuildingStorefront className="w-6 h-6" />}
        />
        <StatsCard
          title="Total Records"
          value={total}
          icon={<HiOutlineGift className="w-6 h-6" />}
        />
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Donation Trend</h3>
          <BarChart data={chartData} barColor="#C4A265" height={200} />
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search business..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-10 pr-4 py-2 w-52 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <select
          value={monthFilter}
          onChange={(e) => { setMonthFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
        >
          <option value="">All Months</option>
          {MONTH_NAMES.map((name, i) => (
            <option key={i} value={String(i + 1)}>{name}</option>
          ))}
        </select>
        <select
          value={yearFilter}
          onChange={(e) => { setYearFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
        >
          <option value="">All Years</option>
          {currentYears.map((y) => (
            <option key={y} value={String(y)}>{y}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {!loading && donations.length === 0 ? (
          <EmptyState
            icon={<HiOutlineGift className="w-8 h-8" />}
            title="No donations recorded yet"
            description="Add your first donation record to start tracking impact."
          />
        ) : (
          <>
            <DataTable columns={columns} data={donations} loading={loading} />
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} total={total} />
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit Donation" : "Add Donation"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-sm text-red-700 bg-red-50 rounded-lg">{error}</div>
          )}

          {/* Merchant */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Merchant *</label>
            <select
              value={form.merchant_id}
              onChange={(e) => setForm({ ...form, merchant_id: e.target.value })}
              required
              disabled={!!editingId}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white disabled:bg-gray-50"
            >
              <option value="">Select a merchant...</option>
              {merchants.map((m) => (
                <option key={m.id} value={String(m.id)}>{m.business_name}</option>
              ))}
            </select>
          </div>

          {/* Period */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Month *</label>
              <select
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
              >
                {MONTH_NAMES.map((name, i) => (
                  <option key={i} value={String(i + 1)}>{name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
              <select
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
              >
                {currentYears.map((y) => (
                  <option key={y} value={String(y)}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Processing Volume */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Processing Volume ($)
              {form.auto_calculate && " *"}
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.processing_volume}
              onChange={(e) => setForm({ ...form, processing_volume: e.target.value })}
              required={form.auto_calculate}
              placeholder="e.g. 50000"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Auto-calculate toggle */}
          {!editingId && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.auto_calculate}
                onChange={(e) => setForm({ ...form, auto_calculate: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">
                Auto-calculate donation (0.15% of processing volume)
              </span>
            </label>
          )}

          {/* Donation Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Donation Amount ($) {!form.auto_calculate && "*"}
            </label>
            {form.auto_calculate && !editingId ? (
              <div className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-600">
                {computedAmount ? `$${computedAmount}` : "Enter processing volume above"}
              </div>
            ) : (
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={form.donation_amount}
                onChange={(e) => setForm({ ...form, donation_amount: e.target.value })}
                required={!form.auto_calculate || !!editingId}
                placeholder="e.g. 75.00"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            )}
          </div>

          {/* Charity Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Charity / Nonprofit</label>
            <input
              type="text"
              value={form.charity_name}
              onChange={(e) => setForm({ ...form, charity_name: e.target.value })}
              placeholder="e.g. Special Olympics"
              maxLength={200}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              maxLength={10000}
              placeholder="Optional notes..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : editingId ? "Update" : "Add Donation"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setDeletingId(null); }}
        title="Delete Donation"
        size="sm"
      >
        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to delete this donation record? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => { setShowDeleteModal(false); setDeletingId(null); }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </Modal>
    </motion.div>
  );
}
