import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { ContactRequestInput } from "@shared/routes";

export function useCreateContactRequest() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContactRequestInput) => {
      const res = await fetch(api.contact.create.path, {
        method: api.contact.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit request");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Request Received",
        description: "We'll get back to you shortly regarding your electrical needs.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
