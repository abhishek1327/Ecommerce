import LineChart from "@/components/charts/LineChart";
import PieChart from "../../components/charts/PieChart";
import IndiaMap from "@/components/charts/IndiaMap";
import StateTable from "../../components/StateTable";

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-2 bg-white rounded shadow p-4">
          <h2 className="text-lg font-medium mb-3">Line Graph</h2>
          <LineChart />
        </div>

        <div className="bg-white rounded shadow p-4">
          <h2 className="text-lg font-medium mb-3">Pie Chart</h2>
          <PieChart />
        </div>
      </div>

      <div className="mt-6 bg-white rounded shadow p-4">
        <h2 className="text-lg font-medium mb-3">India Map</h2>
        <IndiaMap />
      </div>

        <div className="mt-6 bg-white rounded shadow p-4">
          <StateTable />
        </div>
    </div>
  );
}
