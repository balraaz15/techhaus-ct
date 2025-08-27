"use client";

import { Button, Combobox, DataTable, Input } from "@/components";

import { getBreweryList } from "@/services/breweryService";
import { addToFav } from "@/services/favorites";
import { getMetaData } from "@/services/meta";
import { Brewery } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, HeartIcon } from "lucide-react";

interface searchQueries {
  page: number;
  per_page: number;
}

export default function Home() {
  const columns: ColumnDef<Brewery>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Name
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "brewery_type",
      header: "Type",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "city",
      header: "City",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "state",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            State
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "website_url",
      header: "Website URL",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "",
      header: "Action",
      cell: ({ row }) => (
        <HeartIcon
          onClick={() => handleFavorite(row.original.id)}
          className="cursor-pointer size-4"
        />
      ),
    },
  ];

  const { data: breweries, isPending } = useQuery({
    queryKey: ["breweries"],
    queryFn: getBreweryList,
  });

  const handleFavorite = (id: string) => {
    addToFav(id);
  };

  const { data: metadata, isPending: metadataPending } = useQuery({
    queryKey: ["metadata"],
    queryFn: getMetaData,
  });

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Breweries</h1>

      <section className="flex gap-4 items-center justify-center">
        <Input placeholder="Search breweries..." />
        <div>
          <label>State:</label>
          {/* <Combobox options={metadata?.data?.by_state ?? []} /> */}
        </div>
        <div>
          <label>Type:</label>
          {/* <Combobox options={metadata?.data?.by_type ?? []} /> */}
        </div>
      </section>

      {isPending ? (
        <p>Loading...</p>
      ) : (
        <DataTable columns={columns} data={breweries?.data} />
      )}
    </section>
  );
}
