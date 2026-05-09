/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "@/lib/axios";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tags, ChevronLeft, Save } from "lucide-react";

interface ICategory {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
}

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState<ICategory | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/category/${id}`);
        const data = res.data.data;
        setCategory(data);
        setFormData({
          name: data.name || "",
          description: data.description || "",
        });
      } catch (err: any) {
        toast.error(
          err.response?.data?.message || "Failed to load category details",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCategory();
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      setSaving(true);
      await api.patch(`/category/${id}`, {
        name: formData.name,
        description: formData.description,
      });
      toast.success("Category updated successfully");
      setTimeout(() => {
        navigate("/categories");
      }, 1500);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update category");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <Skeleton className="h-10 w-48" />
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/3 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" asChild className="-ml-2">
          <Link to="/categories">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Link>
        </Button>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="bg-primary/5 text-primary border-primary/20 font-mono"
          >
            ID: {id?.slice(-8)}
          </Badge>
        </div>
      </div>

      <Card className="border-primary/20 shadow-lg animate-in fade-in zoom-in-95 duration-300">
        <CardHeader className="bg-primary/5 pb-6 border-b">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-xl w-fit">
              <Tags className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Edit Category</CardTitle>
              <CardDescription>
                Update the details and description of this product category.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Category Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Hair Care"
                className="capitalize font-medium"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the types of products or services in this category..."
                className="min-h-[120px] resize-y"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Optional: Providing a clear description helps staff understand
                categorization.
              </p>
            </div>
          </div>

          {category?.createdAt && (
            <div className="text-xs text-muted-foreground pt-4 border-t">
              Category created on:{" "}
              {new Date(category.createdAt).toLocaleDateString()}
            </div>
          )}
        </CardContent>

        <CardFooter className="bg-muted/30 border-t pt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/categories")}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            className="shadow-md shadow-primary/20 min-w-[140px]"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              "Saving..."
            ) : (
              <span className="flex items-center">
                <Save className="mr-2 h-4 w-4" /> Save Category
              </span>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default EditCategory;
