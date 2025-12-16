import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    subjectLine: "",
    inquiryType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subjectLine);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Contact Number: ${formData.contactNumber || "N/A"}\n` +
      `Inquiry Type: ${formData.inquiryType}\n\n` +
      `Message:\n${formData.message}`
    );
    
    window.location.href = `mailto:contact@kaysmythe.com?subject=${subject}&body=${body}`;
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      contactNumber: "",
      subjectLine: "",
      inquiryType: "",
      message: "",
    });
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 md:px-8 md:py-24">
      <h1 className="mb-12 text-center font-bold">CONTACT KAY</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2">
          <Label htmlFor="name">
            Name <span className="opacity-70">*</span>
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
            placeholder="Your name"
            className="border-[#faefe0]/20 bg-transparent"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="opacity-70">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            placeholder="your.email@example.com"
            className="border-[#faefe0]/20 bg-transparent"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactNumber">Contact Number</Label>
          <Input
            id="contactNumber"
            type="tel"
            value={formData.contactNumber}
            onChange={(e) =>
              setFormData({ ...formData, contactNumber: e.target.value })
            }
            placeholder="+1 (555) 123-4567"
            className="border-[#faefe0]/20 bg-transparent"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subjectLine">
            Subject Line <span className="opacity-70">*</span>
          </Label>
          <Input
            id="subjectLine"
            value={formData.subjectLine}
            onChange={(e) =>
              setFormData({ ...formData, subjectLine: e.target.value })
            }
            required
            placeholder="Brief subject line"
            className="border-[#faefe0]/20 bg-transparent"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="inquiryType">
            Inquiry Type <span className="opacity-70">*</span>
          </Label>
          <Select
            value={formData.inquiryType}
            onValueChange={(value) =>
              setFormData({ ...formData, inquiryType: value })
            }
            required
          >
            <SelectTrigger id="inquiryType" className="border-[#faefe0]/20 bg-transparent">
              <SelectValue placeholder="Select inquiry type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="media-request">Media Request</SelectItem>
              <SelectItem value="research-writing">Research / Writing</SelectItem>
              <SelectItem value="comment">Comment</SelectItem>
              <SelectItem value="hate-mail">Hate Mail</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">
            Message <span className="opacity-70">*</span>
          </Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
            placeholder="Your message..."
            rows={8}
            className="resize-y border-[#faefe0]/20 bg-transparent"
          />
        </div>

        <Button type="submit" className="w-full bg-[#faefe0] text-[#282a29] transition-opacity hover:bg-[#faefe0] hover:opacity-80">
          SUBMIT
        </Button>
      </form>
    </div>
  );
}