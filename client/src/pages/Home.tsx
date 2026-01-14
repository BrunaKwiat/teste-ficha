import { InspectionForm } from "@/components/InspectionForm";
import { useInspections } from "@/hooks/use-inspections";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Loader2, FileText, CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [view, setView] = useState<"list" | "form">("form");
  const { data: inspections, isLoading } = useInspections();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "concession": return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case "rejected": return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved": return "Aprovado";
      case "concession": return "Concessão";
      case "rejected": return "Reprovado";
      default: return status;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved": return "default"; // green-ish in theme
      case "concession": return "secondary"; // amber-ish
      case "rejected": return "destructive"; // red
      default: return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Navigation Header */}
      <header className="bg-white border-b sticky top-0 z-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold font-display">
              RQ
            </div>
            <span className="font-bold text-lg tracking-tight">Qualidade<span className="text-primary">Sys</span></span>
          </div>
          
          <nav className="flex gap-4">
            <Button 
              variant={view === "form" ? "default" : "ghost"} 
              onClick={() => setView("form")}
              size="sm"
            >
              Nova Inspeção
            </Button>
            <Button 
              variant={view === "list" ? "default" : "ghost"} 
              onClick={() => setView("list")}
              size="sm"
            >
              Histórico
            </Button>
          </nav>
        </div>
      </header>

      <main className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {view === "form" ? (
          <InspectionForm />
        ) : (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Histórico de Inspeções</h1>
                <p className="text-muted-foreground">Registro de todas as inspeções realizadas.</p>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : inspections?.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">Nenhuma inspeção encontrada</h3>
                <p className="text-muted-foreground mb-6">Comece criando sua primeira ficha de inspeção.</p>
                <Button onClick={() => setView("form")}>Criar Nova Inspeção</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {inspections?.map((inspection) => (
                  <Card key={inspection.id} className="p-4 hover:shadow-md transition-shadow border-l-4 border-l-primary flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">#{inspection.id.toString().padStart(4, '0')}</span>
                        <h3 className="font-bold">{inspection.supplier}</h3>
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-4">
                        <span>NF: {inspection.invoiceNumber}</span>
                        <span>•</span>
                        <span>{inspection.deliveryDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Qualidade</p>
                        <p className="font-bold text-lg">{inspection.ratingQuality || '-'}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                         <Badge variant={getStatusVariant(inspection.finalResult) as any} className="gap-1 pl-1 pr-3 py-1">
                          {getStatusIcon(inspection.finalResult)}
                          {getStatusText(inspection.finalResult)}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
