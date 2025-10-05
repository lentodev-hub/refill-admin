

"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, UploadCloud } from "lucide-react"
import { Label } from "@/components/ui/label"

const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/
);

const vendorFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().regex(phoneRegex, 'Invalid phone number'),
  mpesaName: z.string().min(2, "M-Pesa name is required."),
  mpesaPhone: z.string().regex(phoneRegex, 'Invalid M-Pesa phone number'),
  bankAccountName: z.string().min(2, "Bank account name is required."),
  bankAccountNumber: z.string().min(5, "Bank account number is required."),
  bank: z.string().min(2, "Bank name is required."),
  shopPictures: z.any().optional(),
})

type VendorFormValues = z.infer<typeof vendorFormSchema>

export default function AddVendorPage() {
  const { toast } = useToast()
  const router = useRouter();
  const form = useForm<VendorFormValues>({
    resolver: zodResolver(vendorFormSchema),
    mode: "onChange",
  })

  function onSubmit(data: VendorFormValues) {
    toast({
      title: "Vendor Created!",
      description: `${data.name} has been added as a new vendor and is pending approval.`,
    })
    router.push("/vendors");
  }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                     <Button type="button" variant="outline" size="icon" className="h-7 w-7" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4" />
                        <span className="sr-only">Back</span>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Add New Vendor</h1>
                        <p className="text-muted-foreground">Fill out the form below to create a new vendor account.</p>
                    </div>
                </div>
            
                <Card>
                    <CardHeader>
                        <CardTitle>Vendor Details</CardTitle>
                        <CardDescription>
                        Basic information about the vendor.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Vendor Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., GasFast Deliveries" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., contact@gasfast.com" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., +254712345678" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Shop Pictures</CardTitle>
                        <CardDescription>
                        Upload up to 4 pictures of the vendor's shop.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <FormField
                        control={form.control}
                        name="shopPictures"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Shop Images</FormLabel>
                            <FormControl>
                                <div className="relative flex justify-center w-full h-32 px-6 pt-5 pb-6 mt-1 border-2 border-dashed rounded-md">
                                    <div className="space-y-1 text-center">
                                        <UploadCloud className="w-12 h-12 mx-auto text-muted-foreground" />
                                        <div className="flex text-sm text-muted-foreground">
                                            <Label htmlFor="shopPictures" className="relative font-medium bg-transparent rounded-md cursor-pointer text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary hover:text-primary/80">
                                            <span>Upload up to 4 files</span>
                                            <Input 
                                                id="shopPictures" 
                                                type="file" 
                                                className="sr-only"
                                                multiple
                                                accept="image/*"
                                                onChange={(e) => field.onChange(e.target.files)}
                                            />
                                            </Label>
                                        </div>
                                        <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                                    </div>
                                </div>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Payout Information</CardTitle>
                        <CardDescription>
                        How the vendor will receive their payments.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium mb-4">M-Pesa Details</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <FormField
                                control={form.control}
                                name="mpesaName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Registered M-Pesa Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., GasFast Ltd" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="mpesaPhone"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>M-Pesa Phone</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 0712345678" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            </div>
                        </div>
                        <Separator />
                        <div>
                            <h3 className="text-lg font-medium mb-4">Bank Account Details</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                 <FormField
                                control={form.control}
                                name="bankAccountName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Account Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., GasFast Deliveries Ltd" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="bankAccountNumber"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Account Number</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 1234567890" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                 <FormField
                                control={form.control}
                                name="bank"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Bank Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., KCB Bank" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => router.push('/vendors')}>
                        Cancel
                    </Button>
                    <Button type="submit">Create Vendor</Button>
                </div>
            </div>
        </form>
    </Form>
  )
}
