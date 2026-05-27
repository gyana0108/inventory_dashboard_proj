import { useState } from "react";
import { format } from "date-fns";

const PAGE_SIZE = 10;

export default function MovementsTable({ data }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const rows = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (!data.length) return <p className="empty">No records match the filters.</p>;

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Date / Time</th>
            <th>SKU</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Warehouse</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(m => (
            <tr key={m.id}>
              <td>{format(new Date(m.timestamp), "yyyy-MM-dd HH:mm")}</td>
              <td>{m.sku}</td>
              <td>
                <span className={`badge ${m.movementType === "IN" ? "in" : "out"}`}>
                  {m.movementType}
                </span>
              </td>
              <td>{m.quantity.toLocaleString()}</td>
              <td>{m.warehouse ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹ Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next ›</button>
      </div>
    </div>
  );
}