
import { useState } from "react";
import { Button } from "@/components/ui/button";
import FilterForm from "../components/FilterForm";
import ReportTable from "../components/ReportTable";
import sampleData from "../data/sample.json";

export default function Home() {
  const [filteredData, setFilteredData] = useState(sampleData);

  const handleFilter = (filters) => {
    let result = sampleData;

    if (filters.status !== "all") {
      result = result.filter((item) => item.status === filters.status);
    }
    if (filters.search) {
      result = result.filter((item) =>
        item.customer.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    setFilteredData(result);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Detailed Report</h1>

      <div className="flex flex-wrap gap-3 items-center">
        <FilterForm rows={sampleData} onFilter={handleFilter} />
        <div className="flex gap-2 ml-auto">
          <Button variant="outline" onClick={() => console.log("Download CSV")}>
            CSV
          </Button>
          <Button variant="outline" onClick={() => console.log("Download PDF")}>
            PDF
          </Button>
          <Button variant="destructive" onClick={() => window.print()}>
            Print
          </Button>
        </div>
      </div>

   
      <ReportTable rows={filteredData} />
    </div>
  );
}
