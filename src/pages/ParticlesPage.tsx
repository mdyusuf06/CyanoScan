import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpDown, Search, SlidersHorizontal } from 'lucide-react';
import { cyanoscanApi, queryKeys, type ParticleQueryParams } from '@/api/client';
import type { ParticleClass, ParticleRecord } from '@/api/contracts';
import { useStations } from '@/hooks/useStation';
import { useAppStore } from '@/store/useAppStore';
import { formatTimestamp } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  EmptyState,
  ErrorBanner,
  ParticleClassBadge,
} from '@/components/common/StateFeedback';
import { ParticleDetailDrawer } from '@/components/particles/ParticleDetailDrawer';

export function ParticlesPage() {
  const { data: stations = [] } = useStations();
  const drawerParticleId = useAppStore((s) => s.drawerParticleId);
  const setDrawerParticleId = useAppStore((s) => s.setDrawerParticleId);

  const [stationFilter, setStationFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<ParticleClass | 'all'>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<ParticleQueryParams['sortBy']>('timestamp');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [activeParticle, setActiveParticle] = useState<ParticleRecord | null>(null);

  const queryParams: ParticleQueryParams = {
    stationId: stationFilter,
    particleClass: classFilter,
    search,
    sortBy,
    sortDir,
  };

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: queryKeys.particles(queryParams),
    queryFn: () => cyanoscanApi.fetchParticles(queryParams),
    staleTime: 5_000,
  });

  const particles = data?.items ?? [];

  // Open drawer if navigated from global search with a particle ID
  useEffect(() => {
    if (!drawerParticleId) return;
    const found = particles.find((p) => p.id === drawerParticleId);
    if (found) {
      setActiveParticle(found);
      setDrawerParticleId(null);
    } else {
      cyanoscanApi
        .fetchParticleById(drawerParticleId)
        .then((p) => {
          setActiveParticle(p);
          setDrawerParticleId(null);
        })
        .catch(() => setDrawerParticleId(null));
    }
  }, [drawerParticleId, particles, setDrawerParticleId]);

  const toggleSort = (col: ParticleQueryParams['sortBy']) => {
    if (sortBy === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1B2B27] dark:text-[#E6F5EA]">
            Particle Classification Registry
          </h1>
          <p className="text-xs text-[#8A9A95]">
            Inspect before/after pressure-pulse imagery, Grad-CAM hotspots, and ELISA confirmation status
          </p>
        </div>
        <span className="cyano-pill-tag">{data?.total ?? 0} tracked particles</span>
      </div>

      {/* Filters Toolbar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9A95]"
              aria-hidden="true"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by ID, cycle, or species group..."
              aria-label="Filter particles"
              className="pl-9"
            />
          </div>

          <select
            aria-label="Filter by station"
            value={stationFilter}
            onChange={(e) => setStationFilter(e.target.value)}
            className="h-9 rounded-xl border border-[#DCEAE0] bg-white px-3 text-xs font-medium text-[#1B2B27] dark:border-[#244139] dark:bg-[#0F1E1A] dark:text-[#E6F5EA]"
          >
            <option value="all">All stations</option>
            {stations.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by particle class"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value as ParticleClass | 'all')}
            className="h-9 rounded-xl border border-[#DCEAE0] bg-white px-3 text-xs font-medium text-[#1B2B27] dark:border-[#244139] dark:bg-[#0F1E1A] dark:text-[#E6F5EA]"
          >
            <option value="all">All classifications</option>
            <option value="cyano">Cyano (Gas-vesicle+)</option>
            <option value="non_responsive">Non-responsive</option>
            <option value="uncertain">Uncertain</option>
          </select>
        </div>
      </Card>

      {error && (
        <ErrorBanner
          title="Could not load particles"
          message={error instanceof Error ? error.message : 'Unexpected query error'}
          onRetry={() => refetch()}
        />
      )}

      {isLoading ? (
        <Card className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </Card>
      ) : particles.length === 0 ? (
        <EmptyState
          title="No matching particles"
          description="Try clearing the species search or selecting a different station filter."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('');
                setStationFilter('all');
                setClassFilter('all');
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E5EFE7] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wide text-[#5E706A] dark:border-[#223B34] dark:bg-[#0F1E1A] dark:text-[#96B0A8]">
                <tr>
                  <th className="px-4 py-3">Particle</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Species Group</th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('confidence')}
                      className="inline-flex items-center gap-1 hover:text-[#1E3A8A]"
                    >
                      Confidence
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('deltaBrightnessPct')}
                      className="inline-flex items-center gap-1 hover:text-[#1E3A8A]"
                    >
                      Δ Brightness
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('sinkingVelocityUmPerS')}
                      className="inline-flex items-center gap-1 hover:text-[#1E3A8A]"
                    >
                      Sinking Δvz
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('timestamp')}
                      className="inline-flex items-center gap-1 hover:text-[#1E3A8A]"
                    >
                      Captured
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF5EE] dark:divide-[#203630]">
                {particles.map((pt) => (
                  <tr
                    key={pt.id}
                    onClick={() => setActiveParticle(pt)}
                    className="cursor-pointer transition-colors hover:bg-[#F4FBF5] dark:hover:bg-[#19302A]"
                  >
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#1B2B27] dark:text-[#E6F5EA]">{pt.id}</p>
                      <p className="text-[11px] text-[#8A9A95]">{pt.cycleId}</p>
                    </td>
                    <td className="px-4 py-3">
                      <ParticleClassBadge particleClass={pt.particleClass} />
                    </td>
                    <td className="px-4 py-3 font-medium text-[#1B2B27] dark:text-[#E0F2FE]">
                      {pt.speciesGroup}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {pt.confidence != null ? `${pt.confidence.toFixed(1)}%` : 'Pending'}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                      {pt.deltaBrightnessPct != null ? `${pt.deltaBrightnessPct.toFixed(1)}%` : '—'}
                    </td>
                    <td className="px-4 py-3">
                      {pt.sinkingVelocityUmPerS != null ? `+${pt.sinkingVelocityUmPerS.toFixed(1)} μm/s` : '—'}
                    </td>
                    <td className="px-4 py-3 text-[#8A9A95]">
                      {formatTimestamp(pt.timestamp)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveParticle(pt);
                        }}
                      >
                        <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ParticleDetailDrawer
        particle={activeParticle}
        open={Boolean(activeParticle)}
        onOpenChange={(open) => {
          if (!open) setActiveParticle(null);
        }}
      />
    </div>
  );
}
