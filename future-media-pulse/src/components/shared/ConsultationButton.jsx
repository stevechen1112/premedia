import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/api/client";
import { toast } from "@/components/ui/use-toast";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function ConsultationButton({ className, children, source = "general-consult" }) {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const consultLabel = sc.navigation.consult;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.submitConsultation({ ...form, source });
      toast({ title: "已收到您的諮詢", description: "我們將盡快與您聯繫。" });
      setForm({ name: "", email: "", phone: "", message: "" });
      setOpen(false);
    } catch (err) {
      toast({ title: "提交失敗", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={className}>
          {children || (
            <>
              {consultLabel} <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{consultLabel}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="consult-name">姓名</Label>
            <Input
              id="consult-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consult-email">Email</Label>
            <Input
              id="consult-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consult-phone">電話（選填）</Label>
            <Input
              id="consult-phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consult-message">需求說明</Label>
            <Textarea
              id="consult-message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows={4}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "提交中..." : "送出諮詢"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
