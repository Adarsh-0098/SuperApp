
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth, useUser } from "@/firebase";
import {
  initiateEmailSignIn,
  initiateEmailSignUp,
} from "@/firebase/non-blocking-login";
import { ShieldCheck } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";
import { FirestorePermissionError } from "@/firebase/errors";
import { errorEmitter } from "@/firebase/error-emitter";


const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long." }),
});

type AuthFormType = "login" | "signup";

export default function AuthForm({ type }: { type: AuthFormType }) {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      if (type === "login") {
        initiateEmailSignIn(auth, values.email, values.password);
      } else {
        // For signup, we create the user and also create their document in Firestore.
        const userCredential = await initiateEmailSignUp(auth, values.email, values.password);
        if (userCredential && userCredential.user) {
          const userRef = doc(firestore, "users", userCredential.user.uid);
          const userData = {
            email: userCredential.user.email,
            creationDate: new Date().toISOString(),
            role: "", // Role is initially empty
          };
          setDoc(userRef, userData)
            .catch(error => {
                errorEmitter.emit(
                'permission-error',
                new FirestorePermissionError({
                    path: userRef.path,
                    operation: 'create',
                    requestResourceData: userData,
                })
                );
                setIsLoading(false);
            });
        }
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user && !isUserLoading) {
      // The dashboard layout will handle redirection based on role
      router.push("/dashboard/manufacturer");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
      </div>
    );
  }

  return (
    <Card className="w-[400px] box-glow-primary">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-2">
            <ShieldCheck className="w-10 h-10 text-primary" />
        </div>
        <CardTitle className="text-2xl">
          {type === "login" ? "Welcome Back" : "Create an Account"}
        </CardTitle>
        <CardDescription>
          {type === "login"
            ? "Sign in to continue to FMCG ChainGuard."
            : "Enter your details to get started."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading
                ? "Loading..."
                : type === "login"
                ? "Login"
                : "Sign Up"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-muted-foreground">
          {type === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
          <Button variant="link" asChild>
            <Link href={type === "login" ? "/signup" : "/login"}>
              {type === "login" ? "Sign Up" : "Login"}
            </Link>
          </Button>
        </p>
      </CardFooter>
    </Card>
  );
}
