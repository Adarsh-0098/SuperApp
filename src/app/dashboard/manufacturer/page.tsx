
import { AddProductForm } from "@/components/dashboard/manufacturer/add-product-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function ManufacturerDashboard() {
  return (
    <div className="grid gap-8">
      <h1 className="text-3xl font-bold">Manufacturer Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Add New Product</CardTitle>
          <CardDescription>
            Enter the details of the new product to register it on the blockchain.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AddProductForm />
        </CardContent>
      </Card>
    </div>
  );
}
