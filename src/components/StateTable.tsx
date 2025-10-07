"use client";

import { useState } from "react";

type StateRow = {
  id: number;
  name: string;
  userCount: number;
  active: number;
  deactive: number;
};

// Full list of India states (28 states). Sample user counts are illustrative.
const initialData: StateRow[] = [
  { id: 1, name: "Andhra Pradesh", userCount: 820, active: 600, deactive: 220 },
  { id: 2, name: "Arunachal Pradesh", userCount: 48, active: 35, deactive: 13 },
  { id: 3, name: "Assam", userCount: 310, active: 230, deactive: 80 },
  { id: 4, name: "Bihar", userCount: 540, active: 390, deactive: 150 },
  { id: 5, name: "Chhattisgarh", userCount: 210, active: 150, deactive: 60 },
  { id: 6, name: "Goa", userCount: 35, active: 28, deactive: 7 },
  { id: 7, name: "Gujarat", userCount: 760, active: 560, deactive: 200 },
  { id: 8, name: "Haryana", userCount: 310, active: 230, deactive: 80 },
  { id: 9, name: "Himachal Pradesh", userCount: 70, active: 52, deactive: 18 },
  { id: 10, name: "Jharkhand", userCount: 190, active: 140, deactive: 50 },
  { id: 11, name: "Karnataka", userCount: 900, active: 650, deactive: 250 },
  { id: 12, name: "Kerala", userCount: 420, active: 330, deactive: 90 },
  { id: 13, name: "Madhya Pradesh", userCount: 560, active: 410, deactive: 150 },
  { id: 14, name: "Maharashtra", userCount: 1200, active: 900, deactive: 300 },
  { id: 15, name: "Manipur", userCount: 45, active: 33, deactive: 12 },
  { id: 16, name: "Meghalaya", userCount: 30, active: 22, deactive: 8 },
  { id: 17, name: "Mizoram", userCount: 20, active: 15, deactive: 5 },
  { id: 18, name: "Nagaland", userCount: 28, active: 20, deactive: 8 },
  { id: 19, name: "Odisha", userCount: 380, active: 280, deactive: 100 },
  { id: 20, name: "Punjab", userCount: 300, active: 220, deactive: 80 },
  { id: 21, name: "Rajasthan", userCount: 640, active: 470, deactive: 170 },
  { id: 22, name: "Sikkim", userCount: 10, active: 8, deactive: 2 },
  { id: 23, name: "Tamil Nadu", userCount: 800, active: 600, deactive: 200 },
  { id: 24, name: "Telangana", userCount: 460, active: 340, deactive: 120 },
  { id: 25, name: "Tripura", userCount: 25, active: 18, deactive: 7 },
  { id: 26, name: "Uttar Pradesh", userCount: 1500, active: 1100, deactive: 400 },
  { id: 27, name: "Uttarakhand", userCount: 120, active: 88, deactive: 32 },
  { id: 28, name: "West Bengal", userCount: 980, active: 720, deactive: 260 },
];

export default function StateTable() {
  const [rows, setRows] = useState<StateRow[]>(initialData);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [editing, setEditing] = useState<StateRow | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  function openAdd() {
    setEditing({ id: Date.now(), name: "", userCount: 0, active: 0, deactive: 0 });
    setIsOpen(true);
  }

  function openEdit(row: StateRow) {
    setEditing(row);
    setIsOpen(true);
  }

  function saveRow(r: StateRow) {
    setRows((prev) => {
      const exists = prev.some((p) => p.id === r.id);
      if (exists) return prev.map((p) => (p.id === r.id ? r : p));
      return [...prev, r];
    });
    setIsOpen(false);
    setEditing(null);
  }

  function deleteRow(id: number) {
    if (!confirm("Delete this state?")) return;
    setRows((prev) => {
      const next = prev.filter((p) => p.id !== id);
      // adjust current page if necessary
      const totalPages = Math.max(1, Math.ceil(next.length / pageSize));
      if (currentPage > totalPages) setCurrentPage(totalPages);
      return next;
    });
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-medium">India States</h3>
        <div className="flex gap-2">
          <a href="/products" className="rounded border px-3 py-1 hover:bg-gray-100">View Products</a>
          <button onClick={openAdd} className="rounded bg-foreground text-background px-3 py-1">
            Add State
          </button>
        </div>
      </div>

      <div className="overflow-auto border rounded">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left">S.no</th>
              <th className="px-3 py-2 text-left">State Name</th>
              <th className="px-3 py-2 text-right">User Count</th>
              <th className="px-3 py-2 text-right">Active Members</th>
              <th className="px-3 py-2 text-right">Deactive Members</th>
              <th className="px-3 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {(() => {
              const start = (currentPage - 1) * pageSize;
              const pageRows = rows.slice(start, start + pageSize);
              return pageRows.map((r, i) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">{start + i + 1}</td>
                  <td className="px-3 py-2">{r.name}</td>
                  <td className="px-3 py-2 text-right">{r.userCount}</td>
                  <td className="px-3 py-2 text-right">{r.active}</td>
                  <td className="px-3 py-2 text-right">{r.deactive}</td>
                  <td className="px-3 py-2 text-center">
                    <div className="flex gap-2 justify-center">
                      <button onClick={() => openEdit(r)} className="rounded border px-2 py-1 text-sm">
                        Edit
                      </button>
                      <button onClick={() => deleteRow(r.id)} className="rounded border px-2 py-1 text-sm text-red-600">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ));
            })()}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-3">
        <div className="text-sm text-muted-foreground">Showing {(currentPage - 1) * pageSize + 1} to {Math.min(rows.length, currentPage * pageSize)} of {rows.length}</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} className="px-2 py-1 border rounded" disabled={currentPage === 1}>
            Prev
          </button>
          <div className="flex gap-1">
            {Array.from({ length: Math.max(1, Math.ceil(rows.length / pageSize)) }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setCurrentPage(p)} className={`px-2 py-1 border rounded ${p === currentPage ? "bg-foreground text-background" : ""}`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={() => setCurrentPage((p) => Math.min(Math.ceil(rows.length / pageSize), p + 1))} className="px-2 py-1 border rounded" disabled={currentPage === Math.ceil(rows.length / pageSize)}>
            Next
          </button>
        </div>
      </div>

      {/* Modal for add/edit */}
      {isOpen && editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
          <div className="relative z-10 w-full max-w-md bg-white rounded shadow p-4">
            <h4 className="text-lg font-medium mb-2">{rows.some((r) => r.id === editing.id) ? "Edit" : "Add"} State</h4>
            <div className="grid gap-2">
              <label className="text-sm">State Name</label>
              <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="border rounded px-2 py-1" />

              <label className="text-sm">User Count</label>
              <input type="number" value={editing.userCount} onChange={(e) => setEditing({ ...editing, userCount: Number(e.target.value) })} className="border rounded px-2 py-1" />

              <label className="text-sm">Active Members</label>
              <input type="number" value={editing.active} onChange={(e) => setEditing({ ...editing, active: Number(e.target.value) })} className="border rounded px-2 py-1" />

              <label className="text-sm">Deactive Members</label>
              <input type="number" value={editing.deactive} onChange={(e) => setEditing({ ...editing, deactive: Number(e.target.value) })} className="border rounded px-2 py-1" />

              <div className="mt-3 flex justify-end gap-2">
                <button onClick={() => setIsOpen(false)} className="rounded border px-3 py-1">Cancel</button>
                <button
                  onClick={() => {
                    // basic validation
                    if (!editing.name.trim()) return alert("State name is required");
                    saveRow(editing);
                  }}
                  className="rounded bg-foreground text-background px-3 py-1"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
