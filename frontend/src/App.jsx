import { useState, useCallback } from "react";
import UploadPanel      from "./components/UploadPanel";
import FiltersPanel     from "./components/FiltersPanel";
import MovementsTable   from "./components/MovementsTable";
import InOutPieChart    from "./components/PieChart";
import TimeSeriesChart  from "./components/TimeSeriesChart";
import { fetchMovements } from "./services/api";
import { format, subDays } from "date-fns";

const today     = format(new Date(), "yyyy-MM-dd");
const monthAgo  = format(subDays(new Date(), 30), "yyyy-MM-dd");

export default function App() {
  const [movements, setMovements] = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [uploaded,  setUploaded]  = useState(false);

  // Called after successful SHA validation
  const handleUploadSuccess = useCallback(() => {
    setUploaded(true);
    // Auto-load with default filters after upload
    loadData({ from: monthAgo, to: today, type: "ALL", warehouse: "ALL" });
  }, []);

  async function loadData(filters) {
    setLoading(true);
    try {
      const data = await fetchMovements(filters);
      setMovements(data);
    } catch (e) {
      console.error("Failed to fetch movements", e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>📦 Inventory Movement Dashboard</h1>
      </header>

      <main>
        {/* Upload + SHA Validation */}
        <section className="section">
          <UploadPanel onSuccess={handleUploadSuccess} />
        </section>

        {/* Filters — only shown after a valid upload */}
        {uploaded && (
          <>
            <section className="section">
              <FiltersPanel onFilter={loadData} />
            </section>

            {loading ? (
              <p className="loading">Loading…</p>
            ) : (
              <>
                {/* Charts side-by-side */}
                <section className="charts-row">
                  <InOutPieChart   data={movements} />
                  <TimeSeriesChart data={movements} />
                </section>

                {/* Table */}
                <section className="section">
                  <h2>Stock Movements ({movements.length.toLocaleString()} records)</h2>
                  <MovementsTable data={movements} />
                </section>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}