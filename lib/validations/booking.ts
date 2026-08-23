import { z } from "zod";

export const bookingSchema = z
  .object({
    originLockerId: z.string().min(1, "Choose an origin locker"),
    destinationType: z.enum(["LOCKER", "HOME", "BUSINESS"]),
    destinationLockerId: z.string().optional(),
    destinationAddress: z.string().optional(),
    size: z.enum(["XS", "S", "M", "L", "XL"]),
    speed: z.enum(["STANDARD", "EXPRESS", "SAME_DAY"]),
    senderName: z.string().min(2, "Enter the sender name"),
    senderEmail: z.email("Enter a valid sender email"),
    senderPhone: z.string().min(8, "Enter a valid phone number"),
    recipientName: z.string().min(2, "Enter the recipient name"),
    recipientEmail: z.email("Enter a valid recipient email"),
    recipientPhone: z.string().min(8, "Enter a valid phone number"),
    cardNumber: z.string().min(12, "Enter a card number").max(19),
    cardName: z.string().min(2, "Enter the name on the card"),
    cardExpiry: z.string().regex(/^\d{2}\/\d{2}$/, "Use MM/YY"),
    cardCvc: z.string().regex(/^\d{3,4}$/, "Enter a valid CVC"),
  })
  .superRefine((value, ctx) => {
    if (value.destinationType === "LOCKER" && !value.destinationLockerId) {
      ctx.addIssue({ code: "custom", path: ["destinationLockerId"], message: "Choose a destination locker" });
    }
    if (value.destinationType !== "LOCKER" && !value.destinationAddress) {
      ctx.addIssue({ code: "custom", path: ["destinationAddress"], message: "Enter a destination address" });
    }
  });

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const hostSchema = z.object({
  businessName: z.string().min(2),
  businessType: z.string().min(2),
  address: z.string().min(4),
  postcode: z.string().min(3),
  space: z.string().min(2),
  placement: z.enum(["INDOOR", "OUTDOOR"]),
  hours: z.string().min(2),
  contactName: z.string().min(2),
  contactEmail: z.email(),
  contactPhone: z.string().min(8),
});

export const returnSchema = z.object({
  originalParcelId: z.string().min(1, "Select an order"),
  lockerId: z.string().min(1, "Choose a locker"),
});

export const supportSchema = z.object({
  subject: z.string().min(4, "Enter a subject"),
  message: z.string().min(12, "Please add a little more detail"),
});

export const profileSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.email(),
  emailAlerts: z.boolean(),
  smsAlerts: z.boolean(),
  pushAlerts: z.boolean(),
});
