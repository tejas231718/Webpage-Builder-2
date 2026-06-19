import { Router, Request, Response } from "express";
import { z } from "zod";

const router = Router();

const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  mobile: z.string().min(10, "Mobile number must be at least 10 digits"),
  email: z.string().email("Please enter a valid email address"),
  city: z.string().min(2, "City is required"),
  course: z.string().min(1, "Please select a course"),
});

router.post("/enquiry", (req: Request, res: Response) => {
  const result = enquirySchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.flatten().fieldErrors,
    });
    return;
  }

  req.log.info({ enquiry: result.data }, "New enquiry submitted");

  res.status(200).json({
    success: true,
    message: "Thank you! Our admissions team will contact you shortly.",
  });
});

export default router;
