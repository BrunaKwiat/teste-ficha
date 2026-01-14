import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInspectionSchema, type InsertInspection } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Printer, Save, RefreshCw } from "lucide-react";
import { useCreateInspection } from "@/hooks/use-inspections";
import { Separator } from "@/components/ui/separator";

// Material options
const materialOptions = [
  "TUBO PVC ESG 100 MM",
  "TUBO PVC ESG LEVE 250 MM",
  "TUBO PVC ESG LEVE 300 MM",
  "TUBO PVC SERIE R 100 MM",
  "TUBO PVC PBA CL 20 JEI DN 75 DE 85",
  "TUBO PVC COLETOR ESG JEI 100 MM",
  "Outro"
];

// Default empty values for the form
const defaultValues: Partial<InsertInspection> = {
  supplier: "",
  invoiceNumber: "",
  invoiceDate: "",
  orderNumber: "",
  deliveryDate: "",
  items: [{ description: "", quantity: 0, batch: "" }],
  checkQuantity: false,
  checkDeadline: false,
  checkQuality: false,
  checkPrice: false,
  checkTax: false,
  checkVisual: false,
  checkDimensional: false,
  checkValidity: false,
  finalResult: "approved",
  ratingQuality: "",
  ratingDelivery: "",
  ratingQuantity: "",
  ratingDocs: "",
  receiverName: "",
  qualityInspectorName: "",
};

export function InspectionForm() {
  const createInspection = useCreateInspection();
  
  const form = useForm<InsertInspection>({
    resolver: zodResolver(insertInspectionSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const onSubmit = (data: InsertInspection) => {
    createInspection.mutate(data, {
      onSuccess: () => {
        form.reset(defaultValues);
      }
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    form.reset(defaultValues);
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 print:p-0 print:max-w-none">
      {/* Action Bar - Hidden in Print */}
      <div className="flex justify-between items-center mb-8 no-print">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Nova Inspeção</h1>
          <p className="text-muted-foreground mt-1">Preencha o formulário de recebimento de materiais.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleReset} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Nova Verificação
          </Button>
          <Button variant="outline" onClick={handlePrint} className="gap-2">
            <Printer className="h-4 w-4" />
            Imprimir
          </Button>
          <Button 
            onClick={form.handleSubmit(onSubmit)} 
            disabled={createInspection.isPending}
            className="gap-2 bg-primary hover:bg-primary/90"
          >
            {createInspection.isPending ? (
              "Salvando..."
            ) : (
              <>
                <Save className="h-4 w-4" />
                Salvar Ficha
              </>
            )}
          </Button>
        </div>
      </div>

      {/* The Paper Document */}
      <div className="bg-white paper-shadow rounded-sm p-8 md:p-12 print:shadow-none print:p-0 min-h-[29.7cm]">
        <Form {...form}>
          <form className="space-y-8">
            
            {/* Header / Title */}
            <div className="border-b-2 border-black pb-4 mb-8 text-center">
              <h2 className="text-2xl font-bold uppercase tracking-wider font-display border-2 border-black p-4 inline-block bg-muted/20">
                RQ-501-01 Ficha de Inspeção de Recebimento
              </h2>
            </div>

            {/* Section 1: Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border p-4 bg-muted/5 print:bg-transparent print:border-black">
              <FormField
                control={form.control}
                name="supplier"
                render={({ field }) => (
                  <FormItem className="col-span-1 md:col-span-2">
                    <FormLabel className="uppercase text-xs font-bold text-muted-foreground print:text-black">Fornecedor</FormLabel>
                    <FormControl>
                      <Input {...field} className="font-mono bg-white print:border-none print:border-b print:border-black print:rounded-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="invoiceNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase text-xs font-bold text-muted-foreground print:text-black">Nº Nota Fiscal</FormLabel>
                    <FormControl>
                      <Input {...field} className="font-mono bg-white print:border-none print:border-b print:border-black print:rounded-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="invoiceDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase text-xs font-bold text-muted-foreground print:text-black">Data Emissão</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" className="font-mono bg-white print:border-none print:border-b print:border-black print:rounded-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="orderNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase text-xs font-bold text-muted-foreground print:text-black">Nº Pedido OC</FormLabel>
                    <FormControl>
                      <Input {...field} className="font-mono bg-white print:border-none print:border-b print:border-black print:rounded-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliveryDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase text-xs font-bold text-muted-foreground print:text-black">Data Entrega</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" className="font-mono bg-white print:border-none print:border-b print:border-black print:rounded-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Section 2: Materials */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="text-lg font-bold uppercase font-display">Materiais</h3>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm" 
                  className="no-print text-primary hover:text-primary/80"
                  onClick={() => append({ description: "", quantity: 0, batch: "" })}
                >
                  <Plus className="h-4 w-4 mr-1" /> Adicionar Item
                </Button>
              </div>

              <Table className="border print:border-black">
                <TableHeader className="bg-muted print:bg-gray-200">
                  <TableRow>
                    <TableHead className="w-[50%] font-bold text-black border-r print:border-black">MATERIAL</TableHead>
                    <TableHead className="w-[20%] font-bold text-black border-r print:border-black text-center">QUANTIDADE</TableHead>
                    <TableHead className="w-[25%] font-bold text-black border-r print:border-black text-center">LOTE</TableHead>
                    <TableHead className="w-[5%] no-print"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id} className="print:border-black">
                      <TableCell className="border-r print:border-black p-2">
                        <FormField
                          control={form.control}
                          name={`items.${index}.description` as const}
                          render={({ field: selectField }) => (
                            <div className="space-y-2">
                              <Select 
                                onValueChange={selectField.onChange} 
                                value={selectField.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="border-0 focus:ring-0 shadow-none font-mono h-8 bg-transparent">
                                    <SelectValue placeholder="Selecione o material" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {materialOptions.map((opt) => (
                                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              {selectField.value === "Outro" && (
                                <Input 
                                  placeholder="Especifique o material"
                                  className="h-8 font-mono border-x-0 border-t-0 border-b rounded-none focus-visible:ring-0"
                                  onChange={(e) => selectField.onChange(e.target.value)}
                                />
                              )}
                            </div>
                          )}
                        />
                      </TableCell>
                      <TableCell className="border-r print:border-black p-2">
                        <Input 
                          type="number"
                          {...form.register(`items.${index}.quantity` as const, { valueAsNumber: true })} 
                          className="border-0 focus-visible:ring-0 px-2 h-8 text-center font-mono"
                        />
                      </TableCell>
                      <TableCell className="border-r print:border-black p-2">
                        <Input 
                          {...form.register(`items.${index}.batch` as const)} 
                          placeholder="Lote/Série"
                          className="border-0 focus-visible:ring-0 px-2 h-8 text-center font-mono"
                        />
                      </TableCell>
                      <TableCell className="p-2 no-print text-center">
                        {fields.length > 1 && (
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:text-destructive/80"
                            onClick={() => remove(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Section 3: Checklist */}
            <div className="space-y-4 mt-8">
              <h3 className="text-lg font-bold uppercase font-display border-b pb-2">Checklist de Recebimento</h3>
              <div className="border border-black rounded-sm overflow-hidden">
                <div className="grid grid-cols-12 bg-muted border-b border-black font-bold text-sm p-2 print:bg-gray-200">
                  <div className="col-span-8 md:col-span-10">CRITÉRIO DE AVALIAÇÃO</div>
                  <div className="col-span-4 md:col-span-2 text-center">CONFORME?</div>
                </div>

                {[
                  { label: "A Quantidade está conforme o pedido?", name: "checkQuantity" },
                  { label: "O Prazo de entrega está conforme o combinado?", name: "checkDeadline" },
                  { label: "A Qualidade dos produtos está conforme?", name: "checkQuality" },
                  { label: "Os preços estão conforme o Pedido de Compra?", name: "checkPrice" },
                  { label: "As informações da NF estão conforme?", name: "checkTax" },
                  { label: "Inspeção Visual do material, está ok?", name: "checkVisual" },
                  { label: "Inspeção Dimensional do material, está ok?", name: "checkDimensional" },
                  { label: "Prazo de Validade, está ok?", name: "checkValidity" },
                ].map((item, idx) => (
                  <div key={item.name} className={`grid grid-cols-12 p-2 items-center ${idx !== 7 ? 'border-b border-gray-200 print:border-black' : ''}`}>
                    <div className="col-span-8 md:col-span-10 text-sm font-medium">{item.label}</div>
                    <div className="col-span-4 md:col-span-2 flex justify-center">
                      <FormField
                        control={form.control}
                        name={item.name as any}
                        render={({ field }) => (
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                checked={field.value === true}
                                onChange={() => field.onChange(true)}
                                className="accent-black h-4 w-4"
                              />
                              <span className="text-xs font-bold">SIM</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                checked={field.value === false}
                                onChange={() => field.onChange(false)}
                                className="accent-black h-4 w-4"
                              />
                              <span className="text-xs font-bold">NÃO</span>
                            </label>
                          </div>
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              {/* Section 4: Result */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold uppercase font-display border-b pb-2">Resultado Final</h3>
                <Card className="p-6 border-black bg-muted/10 print:bg-transparent print:border-black">
                  <FormField
                    control={form.control}
                    name="finalResult"
                    render={({ field }) => (
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-3"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="approved" className="border-black text-black" />
                          </FormControl>
                          <FormLabel className="font-bold cursor-pointer">APROVADO</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="concession" className="border-black text-black" />
                          </FormControl>
                          <FormLabel className="font-bold cursor-pointer">APROVADO COM CONCESSÃO</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="rejected" className="border-black text-black" />
                          </FormControl>
                          <FormLabel className="font-bold cursor-pointer text-destructive">REPROVADO</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    )}
                  />
                </Card>
              </div>

              {/* Section 5: Supplier Evaluation */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold uppercase font-display border-b pb-2">Avaliação do Fornecedor</h3>
                <div className="border border-black rounded-sm overflow-hidden text-sm">
                  <div className="grid grid-cols-3 bg-muted border-b border-black font-bold p-2 print:bg-gray-200">
                    <div>CRITÉRIO</div>
                    <div className="col-span-2 text-center text-xs">A (Bom) | B (Regular) | C (Ruim)</div>
                  </div>

                  {[
                    { label: "Qualidade", name: "ratingQuality" },
                    { label: "Prazo Entrega", name: "ratingDelivery" },
                    { label: "Quant./Transp.", name: "ratingQuantity" },
                    { label: "Docs/Atend.", name: "ratingDocs" },
                  ].map((item, idx) => (
                    <div key={item.name} className={`grid grid-cols-3 p-2 items-center ${idx !== 3 ? 'border-b border-gray-200 print:border-black' : ''}`}>
                      <div className="font-medium">{item.label}</div>
                      <div className="col-span-2 flex justify-center">
                        <FormField
                          control={form.control}
                          name={item.name as any}
                          render={({ field }) => (
                            <div className="flex gap-4">
                              {["A", "B", "C"].map((rating) => (
                                <label key={rating} className="flex items-center gap-1 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={item.name}
                                    value={rating}
                                    checked={field.value === rating}
                                    onChange={field.onChange}
                                    className="accent-black h-3 w-3"
                                  />
                                  <span className="text-xs font-bold">{rating}</span>
                                </label>
                              ))}
                            </div>
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 6: Signatures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-8 border-t-2 border-dashed border-gray-300 print:border-black">
              <FormField
                control={form.control}
                name="receiverName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="text-center">
                        <Input {...field} className="border-0 border-b border-black rounded-none text-center font-script text-lg h-10 px-0 focus-visible:ring-0 bg-transparent" placeholder="Assinatura Digital / Nome" />
                        <FormLabel className="text-xs uppercase text-muted-foreground mt-2 block print:text-black">Responsável pelo Recebimento</FormLabel>
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="qualityInspectorName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="text-center">
                        <Input {...field} className="border-0 border-b border-black rounded-none text-center font-script text-lg h-10 px-0 focus-visible:ring-0 bg-transparent" placeholder="Assinatura Digital / Nome" />
                        <FormLabel className="text-xs uppercase text-muted-foreground mt-2 block print:text-black">Responsável Controle de Qualidade</FormLabel>
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Footer Note */}
            <div className="text-[10px] text-muted-foreground text-center mt-8 pt-4 border-t border-gray-100 italic print:text-black print:border-black">
              * Em caso de dúvida com relação ao material consultar o PMC-vv-501 – Procedimento de Materiais Controlados
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
