import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink } from "lucide-react";

/** Map batch status â†’ CSS class name and label */
function getStatusBadge(status) {
  const map = {
    created:   { cls: "badge badge-created",   label: "Created"   },
    processed: { cls: "badge badge-processed", label: "Quality Approved" },
    shipped:   { cls: "badge badge-transit",   label: "In-Transit" },
    delivered: { cls: "badge badge-delivered", label: "Delivered"  },
  };
  return map[status] || { cls: "badge badge-neutral", label: status };
}

const COLUMNS = [
  { key: "batchId",      label: "Batch ID"     },
  { key: "productType",  label: "Product"      },
  { key: "origin",       label: "Origin"       },
  { key: "status",       label: "Status"       },
  { key: "quantity",     label: "Qty (kg)"     },
  { key: "createdAt",    label: "Date"         },
];

function SortIcon({ col, sortKey, sortDir }) {
  if (sortKey !== col) return <ArrowUpDown size={13} className="ml-1 opacity-30" />;
  return sortDir === "asc"
    ? <ArrowUp size={13} className="ml-1" style={{ color: "var(--amber)" }} />
    : <ArrowDown size={13} className="ml-1" style={{ color: "var(--amber)" }} />;
}

function ActivityTable({ batches = [] }) {
  const navigate = useNavigate();
  const [sortKey, setSortKey] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sorted = [...batches].sort((a, b) => {
    let av = a[sortKey] ?? "";
    let bv = b[sortKey] ?? "";
    // Date comparison
    if (sortKey === "createdAt") {
      av = new Date(av).getTime();
      bv = new Date(bv).getTime();
    }
    if (av < bv) return sortDir === "asc" ? -1 : 1;
    if (av > bv) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  if (!batches.length) {
    return (
      <p className="py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
        No batches found. Adjust your filters or create a new batch.
      </p>
    );
  }

  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {COLUMNS.map(({ key, label }) => (
              <th key={key} onClick={() => handleSort(key)}>
                <span className="inline-flex items-center">
                  {label}
                  <SortIcon col={key} sortKey={sortKey} sortDir={sortDir} />
                </span>
              </th>
            ))}
            {/* Actions column â€” not sortable */}
            <th style={{ cursor: "default" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((batch) => {
            const { cls, label } = getStatusBadge(batch.status);
            return (
              <tr
                key={batch.batchId}
                onClick={() => navigate(`/verify/${batch.batchId}`)}
              >
                <td>
                  <span className="table-batch-id">{batch.batchId}</span>
                </td>
                <td style={{ textTransform: "capitalize" }}>{batch.productType}</td>
                <td>{batch.origin}</td>
                <td>
                  <span className={cls}>{label}</span>
                </td>
                <td>{batch.quantity} kg</td>
                <td>
                  {batch.createdAt
                    ? new Date(batch.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "â€”"}
                </td>
                <td>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/verify/${batch.batchId}`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/04 px-3 py-1.5 text-xs font-medium transition hover:border-amber-DEFAULT hover:text-[var(--amber)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <ExternalLink size={12} />
                    Verify
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ActivityTable;
