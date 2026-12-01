'use client'

import { useState } from 'react'
import { useCatalogLeads, type CatalogLead } from '@/hooks/queries/useAdmin'

const PAGE_SIZE = 50

function toCsv(rows: CatalogLead[]): string {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
  const header = ['Name', 'Phone', 'Submitted at']
  const lines = rows.map((r) =>
    [r.name, r.phone, new Date(r.createdAt).toISOString()].map(esc).join(','),
  )
  return [header.map(esc).join(','), ...lines].join('\n')
}

function downloadCsv(rows: CatalogLead[]) {
  const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `catalog-leads-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export default function CatalogLeadsPage() {
  const [page, setPage] = useState(1)
  const { data, isLoading } = useCatalogLeads({ page, limit: PAGE_SIZE })
  const rows = data?.items ?? []

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] leading-[1.3] font-[500] font-sans text-[#0F241D]">Catalog Leads</h1>
          <p className="text-[14px] font-sans text-[#183D33B3] mt-1">
            Visitors who requested the catalog — {data?.total ?? 0} total.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadCsv(rows)}
          disabled={rows.length === 0}
          className="h-9 px-4 rounded bg-[#183D33] text-white text-[13px] font-sans disabled:opacity-50"
        >
          Export this page (CSV)
        </button>
      </div>

      <div className="bg-white border border-[#D9E2DA] rounded-xl overflow-x-auto">
        <table className="w-full text-[13px] font-sans">
          <thead>
            <tr className="text-left text-[#183D33B3] border-b border-[#D9E2DA]">
              <th className="px-4 py-3 font-[600]">Name</th>
              <th className="px-4 py-3 font-[600]">Phone</th>
              <th className="px-4 py-3 font-[600]">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-[#183D33B3]">Loading…</td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-[#183D33B3]">No leads yet.</td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="border-b border-[#EEF2EE]">
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3">{r.phone}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(r.createdAt).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center gap-3 text-[13px] font-sans">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="underline disabled:opacity-40"
          >
            Previous
          </button>
          <span>Page {page} of {data.totalPages}</span>
          <button
            type="button"
            disabled={page >= data.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="underline disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
