"use client";

import { MetricCardGrid } from "./metricCardGrid";
import {
  useDashboardMetrics,
  useProfilesCompanies,
} from "@/lib/hooks/useDashboardHooks";
import { LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductsWrapper } from "./productsWrapper";
import { LineSeparator } from "../shared/separator";
import { CarouselCharts } from "../charts/carouselCharts";
import { CardGridSkeleton } from "../shared/skeletonCardGrid";

export default function Dashboard() {
  const { data, isLoading } = useDashboardMetrics();

  if (isLoading) {
    return <CardGridSkeleton />;
  }
  return (
    <div className="pb-5">
      <MetricCardGrid
        omset_kotor={data.omset_kotor}
        pengeluaran={data.pengeluaran}
        profit_bersih={data.profit_bersih}
        total_transaksi_penjualan={data.total_transaksi_penjualan}
        total_transaksi_pembelian={data.total_transaksi_pembelian}
      />
      <LineSeparator />
      <CarouselCharts />
      <LineSeparator />
      <ProductsWrapper
        top={data.top_5_barang}
        bottom={data.top_5_least_barang}
      />
    </div>
  );
}
