"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CreateCouponPage() {
  const [form, setForm] = useState({
    code: "",
    type: "percentage",
    value: "",
    startDate: "",
    endDate: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.code || !form.value || !form.startDate || !form.endDate) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to create coupon");
      }
      alert("Coupon created successfully!");
      router.push("/products");
    } catch (err) {
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="max-w-md mx-auto mt-10 p-6 shadow-xl">
      <CardContent>
        <h1 className="text-2xl font-bold mb-4">Create Coupon / Discount Code</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium" htmlFor="code">Coupon Code*</label>
            <input
              id="code"
              name="code"
              type="text"
              value={form.code}
              onChange={handleChange}
              className="w-full border rounded p-2"
              placeholder="e.g. SAVE20"
              required
            />
          </div>

          <div>
            <label className="block font-medium" htmlFor="type">Discount Type</label>
            <select
              id="type"
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="percentage">Percentage</option>
              <option value="flat">Flat Amount</option>
            </select>
          </div>

          <div>
            <label className="block font-medium" htmlFor="value">Value*</label>
            <input
              id="value"
              name="value"
              type="number"
              min="1"
              value={form.value}
              onChange={handleChange}
              className="w-full border rounded p-2"
              placeholder="e.g. 20"
              required
            />
          </div>

          <div>
            <label className="block font-medium" htmlFor="startDate">Start Date*</label>
            <input
              id="startDate"
              name="startDate"
              type="date"
              value={form.startDate}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium" htmlFor="endDate">End Date*</label>
            <input
              id="endDate"
              name="endDate"
              type="date"
              value={form.endDate}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Creating..." : "Create Coupon"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
