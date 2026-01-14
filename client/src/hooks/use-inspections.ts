import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertInspection, Inspection } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useInspections() {
  return useQuery({
    queryKey: [api.inspections.list.path],
    queryFn: async () => {
      const res = await fetch(api.inspections.list.path);
      if (!res.ok) throw new Error("Failed to fetch inspections");
      return api.inspections.list.responses[200].parse(await res.json());
    },
  });
}

export function useInspection(id: number) {
  return useQuery({
    queryKey: [api.inspections.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.inspections.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch inspection");
      return api.inspections.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateInspection() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertInspection) => {
      const res = await fetch(api.inspections.create.path, {
        method: api.inspections.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.inspections.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create inspection");
      }
      return api.inspections.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.inspections.list.path] });
      toast({
        title: "Sucesso",
        description: "Ficha de inspeção salva com sucesso.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
