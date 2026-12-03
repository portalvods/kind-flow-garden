import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Activity, ShieldCheck, Globe, Users, Clock, History, TrendingUp } from "lucide-react";
import { getSystemStatus } from "@/lib/monitoring.functions";
import { getAccessSummary } from "@/lib/access-monitoring.functions";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export const Route = createFileRoute("/_authenticated/admin/monitoramento")({
  component: MonitoringPage,
});

function MonitoringPage() {
  const systemStatusFn = useServerFn(getSystemStatus);
  const accessSummaryFn = useServerFn(getAccessSummary);
  const [days, setDays] = useState<1 | 7 | 30>(7);

  const { data: access, isLoading: accessLoading } = useQuery({
    queryKey: ["access-summary", days],
    queryFn: () => accessSummaryFn({ data: { days } }),
    refetchInterval: 60000,
  });

  const { data: status, isLoading: statusLoading } = useQuery({
    queryKey: ["system-status"],
    queryFn: () => systemStatusFn(),
    refetchInterval: 30000,
  });

  const { data: sessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ["active-sessions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_sessions")
        .select("id, user_id, last_active_at, created_at")
        .order("last_active_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      const rows = data ?? [];
      const ids = rows.map((r) => r.user_id);
      let profilesById: Record<string, { full_name: string | null; whatsapp: string | null }> = {};
      if (ids.length) {
        const { data: profs } = await supabase
          .from("profiles")
          .select("id, full_name, whatsapp")
          .in("id", ids);
        for (const p of profs ?? []) profilesById[p.id] = { full_name: p.full_name, whatsapp: p.whatsapp };
      }
      return rows.map((r) => ({ ...r, profiles: profilesById[r.user_id] ?? null }));
    },
    refetchInterval: 15000,
  });

  const onlineCount = (sessions ?? []).filter(
    (s: any) => s.last_active_at && new Date(s.last_active_at).getTime() > Date.now() - 5 * 60 * 1000,
  ).length;


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold">Monitoramento do Sistema</h1>
        <p className="text-muted-foreground">Status em tempo real das conexões e usuários ativos.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glass-card overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Evolution API</CardTitle>
            <Activity className={`h-4 w-4 ${status?.evolution ? "text-green-500" : "text-red-500 animate-pulse"}`} />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{statusLoading ? "..." : (status?.evolution ? "Online" : "Offline")}</div>
              <Badge variant={status?.evolution ? "secondary" : "destructive"}>
                {status?.evolution ? "Conectado" : "Erro"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Busca de conteúdos</CardTitle>
            <Globe className={`h-4 w-4 ${status?.tmdb ? "text-green-500" : "text-red-500 animate-pulse"}`} />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{statusLoading ? "..." : (status?.tmdb ? "Online" : "Offline")}</div>
              <Badge variant={status?.tmdb ? "secondary" : "destructive"}>
                {status?.tmdb ? "Estável" : "Erro"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuários Online</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{onlineCount ?? 0}</div>
              <p className="text-xs text-muted-foreground">Ativos nos últimos 5 min</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="space-y-1.5">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Acessos dos clientes
            </CardTitle>
            <CardDescription>Quantas pessoas entraram e quais páginas mais viram.</CardDescription>
          </div>
          <div className="flex gap-1">
            {([1, 7, 30] as const).map((d) => (
              <Button key={d} size="sm" variant={days === d ? "default" : "outline"} onClick={() => setDays(d)}>
                {d === 1 ? "Hoje" : `${d} dias`}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {accessLoading ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Carregando acessos...</p>
          ) : access ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-border/40 bg-accent/5 p-3">
                  <p className="text-xs text-muted-foreground">Clientes que entraram hoje</p>
                  <p className="text-2xl font-bold">{access.today_clients}</p>
                </div>
                <div className="rounded-lg border border-border/40 bg-accent/5 p-3">
                  <p className="text-xs text-muted-foreground">Acessos hoje</p>
                  <p className="text-2xl font-bold">{access.today_views}</p>
                </div>
                <div className="rounded-lg border border-border/40 bg-accent/5 p-3">
                  <p className="text-xs text-muted-foreground">Clientes no período</p>
                  <p className="text-2xl font-bold">{access.period_clients}</p>
                </div>
              </div>

              <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase border-b border-border/40">
                    <tr>
                      <th className="px-4 py-2">Página</th>
                      <th className="px-4 py-2">Acessos</th>
                      <th className="px-4 py-2">Clientes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {access.pages.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="px-4 py-6 text-center text-muted-foreground">
                          Nenhum acesso registrado ainda.
                        </td>
                      </tr>
                    ) : (
                      access.pages.map((p) => (
                        <tr key={p.page} className="hover:bg-accent/5">
                          <td className="px-4 py-2 font-medium">{p.page}</td>
                          <td className="px-4 py-2">{p.views}</td>
                          <td className="px-4 py-2 text-muted-foreground">{p.clients}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {access.daily.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {access.daily.slice(-7).map((d) => (
                    <Badge key={d.date} variant="outline" className="font-normal">
                      {new Date(d.date).toLocaleDateString("pt-BR")} · {d.clients} clientes · {d.views} acessos
                    </Badge>
                  ))}
                </div>
              )}
            </>
          ) : null}
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            Sessões Ativas & Histórico Recente
          </CardTitle>
          <CardDescription>Lista dos últimos usuários que interagiram com o portal.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase border-b border-border/40">
                <tr>
                  <th className="px-4 py-3">Usuário</th>
                  <th className="px-4 py-3">WhatsApp</th>
                  <th className="px-4 py-3">Última Atividade</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {sessionsLoading ? (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">Carregando sessões...</td></tr>
                ) : sessions?.length === 0 ? (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">Nenhuma sessão registrada.</td></tr>
                ) : sessions?.map((session: any) => {
                  const isOnline = new Date(session.last_active_at).getTime() > Date.now() - 5 * 60 * 1000;
                  return (
                    <tr key={session.id} className="hover:bg-accent/5 transition-colors">
                      <td className="px-4 py-3 font-medium">{session.profiles?.full_name || "Desconhecido"}</td>
                      <td className="px-4 py-3 text-muted-foreground">{session.profiles?.whatsapp || "-"}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {formatDistanceToNow(new Date(session.last_active_at), { addSuffix: true, locale: ptBR })}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {isOnline ? (
                          <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-green-500/20">Online</Badge>
                        ) : (
                          <Badge variant="outline">Offline</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
