import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Archive, Search } from "lucide-react";
import { Card, EmptyState, Head, StatusBadge } from "@/components/ui";
import { courses, lectures, type Status } from "@/lib/mock";

export default function ArsipMahasiswaPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState(searchParams.get("course") ?? "ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Status>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lectures.filter((l) => {
      const matchQuery =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.course.toLowerCase().includes(q) ||
        l.lecturer.toLowerCase().includes(q);
      const matchCourse = courseFilter === "ALL" || l.code === courseFilter;
      const matchStatus = statusFilter === "ALL" || l.status === statusFilter;
      return matchQuery && matchCourse && matchStatus;
    });
  }, [query, courseFilter, statusFilter]);

  return (
    <>
      <Head
        title="Arsip Perkuliahan"
        lead="Cari dan buka ringkasan, transkrip, serta materi adaptif setiap sesi."
      />

      <Card className="mb-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <label htmlFor="search-arsip" className="sr-only">
              Cari judul sesi, mata kuliah, atau dosen
            </label>
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
              aria-hidden="true"
            />
            <input
              id="search-arsip"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul sesi, mata kuliah, atau dosen..."
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white pl-10 pr-3.5 text-[13px] text-ink transition-colors focus:border-pri"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-course" className="sr-only">
              Filter mata kuliah
            </label>
            <select
              id="filter-course"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink transition-colors focus:border-pri"
            >
              <option value="ALL">Semua Mata Kuliah</option>
              {courses.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-status" className="sr-only">
              Filter status arsip
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "ALL" | Status)}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink transition-colors focus:border-pri"
            >
              <option value="ALL">Semua Status</option>
              <option value="Available">Tersedia</option>
              <option value="Processing">Diproses</option>
              <option value="Failed">Gagal diproses</option>
            </select>
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Archive size={22} />}
          title="Tidak ada arsip yang cocok"
          description="Coba ubah kata kunci pencarian atau reset filter mata kuliah dan status."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCourseFilter("ALL");
                setStatusFilter("ALL");
              }}
              className="min-h-[44px] rounded-md bg-pri px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-prid"
            >
              Reset Filter
            </button>
          }
        />
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[660px] text-left text-[13px]">
            <thead className="bg-pril text-prid">
              <tr>
                {["Sesi Perkuliahan", "Mata Kuliah", "Dosen", "Tanggal", "Status", "Aksi"].map(
                  (h) => (
                    <th key={h} className="px-4 py-3.5 font-semibold">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-pril">
              {filtered.map((l) => (
                <tr key={l.id} className="transition-colors duration-150 hover:bg-pril/35">
                  <td className="px-4 py-3.5 font-semibold text-ink">{l.title}</td>
                  <td className="px-4 py-3.5 text-mute">
                    {l.course} ({l.code})
                  </td>
                  <td className="px-4 py-3.5 text-mute">{l.lecturer}</td>
                  <td className="px-4 py-3.5 text-mute">{l.date}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge s={l.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      to={`/mahasiswa/arsip/${l.id}`}
                      className="inline-flex min-h-[36px] items-center font-semibold text-pri transition-colors hover:text-prid hover:underline"
                    >
                      Buka Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
