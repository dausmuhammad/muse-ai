"use client";

import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartColumn,
  CircleAlert,
  ListTodo,
  Menu,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { completionSeries, initialTasks, projects } from "@/lib/sample-data";

const statusLabel = {
  terhambat: "Terhambat",
  berjalan: "Berjalan",
  selesai: "Selesai",
};

const statusVariant = {
  terhambat: "destructive",
  berjalan: "secondary",
  selesai: "outline",
};

const chartConfig = {
  selesai: { label: "Tugas selesai", color: "var(--chart-1)" },
};

function NavLinks({ onNavigate }) {
  return (
    <nav aria-label="Utama" className="flex flex-col gap-1">
      <span className="px-3 pb-1 text-xs font-medium text-muted-foreground">
        Kerja
      </span>
      <Button
        asChild
        variant="secondary"
        className="min-h-11 justify-start font-semibold"
        onClick={onNavigate}
      >
        <a href="#antrian" aria-current="page">
          <ListTodo data-icon="inline-start" />
          Antrian Tugas
        </a>
      </Button>
      <Button
        asChild
        variant="ghost"
        className="min-h-11 justify-start"
        onClick={onNavigate}
      >
        <a href="#tambah">
          <Plus data-icon="inline-start" />
          Tambah Tugas
        </a>
      </Button>
      <Button
        asChild
        variant="ghost"
        className="min-h-11 justify-start"
        onClick={onNavigate}
      >
        <a href="#grafik">
          <ChartColumn data-icon="inline-start" />
          Selesai Minggu Ini
        </a>
      </Button>
    </nav>
  );
}

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("semua");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newProject, setNewProject] = useState(projects[0]);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const counts = useMemo(
    () => ({
      terhambat: tasks.filter((t) => t.status === "terhambat").length,
      berjalan: tasks.filter((t) => t.status === "berjalan").length,
      selesai: tasks.filter((t) => t.status === "selesai").length,
    }),
    [tasks]
  );

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      const matchesFilter = filter === "semua" || t.status === filter;
      const matchesQuery =
        q === "" ||
        t.judul.toLowerCase().includes(q) ||
        t.proyek.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [tasks, query, filter]);

  function toggleDone(task, checked) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? { ...t, status: checked ? "selesai" : "berjalan" }
          : t
      )
    );
  }

  function retryTask(task) {
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: "berjalan" } : t))
    );
  }

  function addTask(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (title === "") {
      setFormError("Judul tugas tidak boleh kosong.");
      return;
    }
    if (tasks.some((t) => t.judul.toLowerCase() === title.toLowerCase())) {
      setFormError("Tugas dengan judul ini sudah ada di antrian.");
      return;
    }
    setTasks((prev) => [
      {
        id: Math.max(0, ...prev.map((t) => t.id)) + 1,
        judul: title,
        proyek: newProject,
        batas: "Belum dijadwalkan",
        status: "berjalan",
      },
      ...prev,
    ]);
    setNewTitle("");
    setFormError("");
    setFilter("semua");
    setQuery("");
  }

  return (
    <div className="grid min-h-dvh md:grid-cols-[240px_1fr]">
      <aside className="hidden flex-col gap-6 border-r bg-sidebar p-4 text-sidebar-foreground md:flex">
        <p className="px-3 text-base font-semibold">Muse AI</p>
        <NavLinks />
        <p className="mt-auto px-3 text-xs text-muted-foreground">
          Dashboard contoh. Semua angka di halaman ini dihitung dari data
          contoh di src/lib/sample-data.js.
        </p>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex min-h-14 items-center gap-3 border-b px-4 py-2">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="min-h-11 md:hidden">
                <Menu data-icon="inline-start" />
                Menu
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col gap-6 p-4">
              <SheetTitle>Muse AI</SheetTitle>
              <NavLinks onNavigate={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>
          <h1 className="text-lg font-semibold">Antrian Tugas</h1>
          <p className="ml-auto hidden text-sm text-muted-foreground sm:block">
            Draf tanpa arah desain, dial 1 / 1 / 1
          </p>
        </header>

        <main className="flex flex-col gap-6 p-4 md:p-6">
          <section aria-label="Ringkasan antrian">
            <Card>
              <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-sm font-medium text-destructive">
                    <CircleAlert aria-hidden="true" className="size-4" />
                    Terhambat, perlu ditindak
                  </span>
                  <span className="text-4xl font-semibold">
                    {counts.terhambat}
                  </span>
                </div>
                <div className="flex gap-10">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">
                      Berjalan
                    </span>
                    <span className="text-2xl font-semibold">
                      {counts.berjalan}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">
                      Selesai
                    </span>
                    <span className="text-2xl font-semibold">
                      {counts.selesai}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground sm:ml-auto sm:max-w-56">
                  Tugas terhambat tampil pertama di tabel, karena di situ
                  keputusanmu dibutuhkan.
                </p>
              </CardContent>
            </Card>
          </section>

          <section id="antrian" aria-label="Daftar tugas" className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <h2 className="text-base font-semibold">Daftar tugas</h2>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:ml-auto">
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari judul atau proyek"
                    aria-label="Cari tugas"
                    className="min-h-11 pl-9"
                  />
                </div>
                <ToggleGroup
                  type="single"
                  value={filter}
                  onValueChange={(v) => v && setFilter(v)}
                  variant="outline"
                  aria-label="Saring berdasarkan status"
                >
                  <ToggleGroupItem value="semua" className="min-h-11">
                    Semua
                  </ToggleGroupItem>
                  <ToggleGroupItem value="terhambat" className="min-h-11">
                    Terhambat
                  </ToggleGroupItem>
                  <ToggleGroupItem value="berjalan" className="min-h-11">
                    Berjalan
                  </ToggleGroupItem>
                  <ToggleGroupItem value="selesai" className="min-h-11">
                    Selesai
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col gap-3" aria-busy="true">
                <p className="text-sm text-muted-foreground">
                  Memuat antrian tugas...
                </p>
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : visibleTasks.length === 0 ? (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyTitle>Tidak ada tugas yang cocok</EmptyTitle>
                  <EmptyDescription>
                    Filter atau kata cari ini tidak menghasilkan tugas apa
                    pun. Ubah kata cari, atau pilih status Semua untuk
                    melihat seluruh antrian.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">Tugas</TableHead>
                    <TableHead scope="col">Status</TableHead>
                    <TableHead scope="col">Batas waktu</TableHead>
                    <TableHead scope="col">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <span className="font-medium">{task.judul}</span>
                        <span className="block text-sm text-muted-foreground">
                          {task.proyek}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[task.status]}>
                          {statusLabel[task.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>{task.batas}</TableCell>
                      <TableCell>
                        <div className="flex min-h-11 items-center gap-2">
                          <Checkbox
                            checked={task.status === "selesai"}
                            onCheckedChange={(checked) =>
                              toggleDone(task, checked === true)
                            }
                            aria-label={`Tandai selesai: ${task.judul}`}
                          />
                          {task.status === "terhambat" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="min-h-11"
                              onClick={() => retryTask(task)}
                            >
                              <RotateCcw data-icon="inline-start" />
                              Jalankan lagi
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </section>

          <Separator />

          <div className="grid gap-6 lg:grid-cols-2">
            <section id="tambah" aria-label="Tambah tugas">
              <Card>
                <CardHeader>
                  <CardTitle>Tambah tugas</CardTitle>
                  <CardDescription>
                    Tugas baru masuk ke antrian dengan status Berjalan.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={addTask} noValidate>
                    <FieldGroup>
                      <Field data-invalid={formError !== "" || undefined}>
                        <FieldLabel htmlFor="judul">Judul tugas</FieldLabel>
                        <Input
                          id="judul"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Tulis tugasnya di sini"
                          aria-invalid={formError !== "" || undefined}
                          className="min-h-11"
                        />
                        {formError !== "" ? (
                          <FieldError>{formError}</FieldError>
                        ) : (
                          <FieldDescription>
                            Satu tugas, satu kalimat yang jelas.
                          </FieldDescription>
                        )}
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="proyek">Proyek</FieldLabel>
                        <Select value={newProject} onValueChange={setNewProject}>
                          <SelectTrigger id="proyek" className="min-h-11 w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {projects.map((p) => (
                                <SelectItem key={p} value={p}>
                                  {p}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Button type="submit" className="min-h-11">
                        <Plus data-icon="inline-start" />
                        Tambah ke antrian
                      </Button>
                    </FieldGroup>
                  </form>
                </CardContent>
              </Card>
            </section>

            <section id="grafik" aria-label="Grafik penyelesaian tugas">
              <Card>
                <CardHeader>
                  <CardTitle>
                    Berapa tugas yang selesai per hari, 7 hari terakhir?
                  </CardTitle>
                  <CardDescription>
                    Data contoh dari src/lib/sample-data.js, bukan catatan
                    nyata.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-56 w-full">
                    <BarChart data={completionSeries} accessibilityLayer>
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="hari"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="selesai"
                        fill="var(--color-selesai)"
                        radius={4}
                      />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </section>
          </div>

          <footer className="text-sm text-muted-foreground">
            <p>
              Keputusan desain: antrian ditaruh sebelum grafik karena
              pekerjaan halaman ini adalah menindak tugas yang terhambat,
              bukan melihat laporan. Palet netral bawaan preset radix-nova
              dipakai apa adanya, aksen primer hanya untuk tindakan utama,
              karena belum ada arah merek dari pemilik produk.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
