
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon, CheckCircle, Copy } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { generateProductHash, ProductHashInput } from "@/ai/flows/generate-product-hash-flow";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const formSchema = z.object({
  name: z.string().min(2, { message: "Product name must be at least 2 characters." }),
  batch: z.string().min(1, { message: "Batch number is required." }),
  factory: z.string().min(2, { message: "Factory name is required." }),
  date: z.date({ required_error: "A manufacturing date is required." }),
  price: z.coerce.number().positive({ message: "Price must be a positive number." }),
});

type ProductSubmission = z.infer<typeof formSchema> & { hash: string };

export function AddProductForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ProductSubmission | null>(null);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            batch: "",
            factory: "",
            price: 0,
        },
    });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const hashInput: ProductHashInput = {
        name: values.name,
        batch: values.batch,
        factory: values.factory,
        date: values.date.toISOString(),
      };
      
      const { hash } = await generateProductHash(hashInput);

      // In a real app, you'd call the smart contract here.
      // For now, we'll simulate success and show the result.
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setResult({ ...values, hash });
      form.reset();

    } catch(error) {
        console.error("Error registering product:", error);
        toast({
            variant: "destructive",
            title: "Registration Failed",
            description: "Could not generate a unique hash for the product. Please try again."
        });
    } finally {
        setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: "Copied to Clipboard",
        description: "The product hash has been copied."
    });
  }

  return (
    <>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Premium Coffee Beans" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="batch"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Batch Number</FormLabel>
              <FormControl>
                <Input placeholder="e.g., BATCH-00123" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="factory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Factory Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Nairobi, Kenya" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Manufacturing Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price (USD)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 25.99" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="md:col-span-2">
            <Button type="submit" className="w-full md:w-auto" disabled={isLoading}>
                {isLoading ? "Registering..." : "Register Product"}
            </Button>
        </div>
      </form>
    </Form>
     {result && (
        <Dialog open={!!result} onOpenChange={(open) => !open && setResult(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <div className="flex justify-center mb-4">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
              <DialogTitle className="text-center text-2xl">Product Registered!</DialogTitle>
              <DialogDescription className="text-center">
                The product has been successfully registered with a unique digital hash.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-1">
                    <h4 className="text-sm font-medium text-muted-foreground">Product Name</h4>
                    <p className="font-semibold">{result.name}</p>
                </div>
                <div className="space-y-1">
                    <h4 className="text-sm font-medium text-muted-foreground">Unique Product Hash (SHA-256)</h4>
                    <div className="flex items-center gap-2">
                        <p className="text-sm font-mono bg-muted p-2 rounded-md break-all flex-1">{result.hash}</p>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(result.hash)}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                        <h4 className="font-medium text-muted-foreground">Batch #</h4>
                        <p>{result.batch}</p>
                    </div>
                     <div className="space-y-1">
                        <h4 className="font-medium text-muted-foreground">Price</h4>
                        <p>${result.price.toFixed(2)}</p>
                    </div>
                    <div className="space-y-1">
                        <h4 className="font-medium text-muted-foreground">Factory</h4>
                        <p>{result.factory}</p>
                    </div>
                    <div className="space-y-1">
                        <h4 className="font-medium text-muted-foreground">Mfg. Date</h4>
                        <p>{format(result.date, "PPP")}</p>
                    </div>
                 </div>
            </div>
            <DialogFooter className="sm:justify-center">
              <Button type="button" onClick={() => setResult(null)}>
                Done
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
