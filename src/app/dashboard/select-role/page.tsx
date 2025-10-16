
"use client";

import { useState } from "react";
import { useFirestore, useUser } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, Store, ArrowRight } from "lucide-react";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const roles = [
  {
    name: "Manufacturer",
    description: "I produce goods and want to register them on the blockchain to ensure their authenticity.",
    icon: <Building className="w-12 h-12 mb-4 text-primary" />,
    value: "manufacturer",
  },
  {
    name: "Seller / Retailer",
    description: "I sell products and need to verify their authenticity and manage my inventory.",
    icon: <Store className="w-12 h-12 mb-4 text-primary" />,
    value: "seller",
  },
];

export default function SelectRolePage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelection = (role: string) => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!user || !selectedRole) return;

    setIsLoading(true);
    const userDocRef = doc(firestore, "users", user.uid);
    const roleData = { role: selectedRole };
    
    updateDoc(userDocRef, roleData)
      .then(() => {
        router.push(`/dashboard/${selectedRole}`);
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'update',
          requestResourceData: roleData,
        });
        errorEmitter.emit('permission-error', permissionError);
        setIsLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <Card className="border-0 md:border md:box-glow-primary">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">Welcome! What is your role?</CardTitle>
                <CardDescription className="text-lg text-muted-foreground">
                Choose your role to get started with the right set of tools.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8 py-10">
                {roles.map((role) => (
                <Card
                    key={role.value}
                    className={`cursor-pointer transition-all duration-300 ${
                    selectedRole === role.value
                        ? "border-primary ring-2 ring-primary box-glow-primary"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => handleRoleSelection(role.value)}
                >
                    <CardContent className="flex flex-col items-center text-center p-8">
                        {role.icon}
                        <h3 className="text-xl font-semibold mb-2">{role.name}</h3>
                        <p className="text-muted-foreground">{role.description}</p>
                    </CardContent>
                </Card>
                ))}
            </CardContent>
            <CardFooter className="flex justify-center">
                <Button
                size="lg"
                onClick={handleContinue}
                disabled={!selectedRole || isLoading}
                >
                {isLoading ? "Saving..." : "Continue"}
                <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
