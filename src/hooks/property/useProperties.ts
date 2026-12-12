"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { createProperty, getProperty, updateProperty } from "@/src/services/property.service";
import type { PropertyImage } from "@/src/types/property.type";
import type { PropertyFormData } from "@/src/validations/property/property.schema";
import { ApiError, toast } from "@/src/configs";
import { propertyDefaultValues, PROPERTY_MESSAGES, PROPERTY_VALIDATION, ROUTES } from "@/src/constants";

const fileCount = (images: PropertyFormData["images"]): number =>
  Array.isArray(images) ? images.filter((f) => f instanceof File).length : images instanceof File ? 1 : 0;

export function useProperties(mode: "create" | "edit") {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const { user, isLoading } = useAuth();

  const [loading, setLoading] = useState(mode !== "create");
  const [serverError, setServerError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [initial, setInitial] = useState<PropertyFormData>(propertyDefaultValues);
  const [existingImages, setExistingImages] = useState<PropertyImage[]>([]);
  const [removeImageIds, setRemoveImageIds] = useState<string[]>([]);

  const retryLoad = useCallback(() => setReloadToken((token) => token + 1), []);

  useEffect(() => {
    if (!isLoading && !user) router.replace(ROUTES.LOGIN);
  }, [isLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    if (mode === "edit" && id) {
      (async () => {
        setLoading(true);
        setLoadError(null);
        try {
          const p = await getProperty(id);
          if (p.ownerId && p.ownerId !== user.id) {
            setLoadError(PROPERTY_MESSAGES.NOT_OWNER);
            return;
          }
          setExistingImages(p.images ?? []);
          setInitial({
            title: p.title,
            description: p.description ?? "",
            price: Number(p.price),
            city: p.city ?? "",
            address: p.address ?? "",
            propertyType: p.propertyType ?? "HOUSE",
            listingType: p.listingType ?? "SALE",
            bedrooms: p.bedrooms ?? 0,
            bathrooms: p.bathrooms ?? 0,
            area: Number(p.area ?? 0),
            images: [],
            isPublished: p.isPublished ?? true,
            isFeatured: p.isFeatured ?? false,
          });
        } catch (err) {
          setLoadError(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.LOAD_ONE_FAILED);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [user, mode, id, reloadToken]);

  const onCreate = async (data: PropertyFormData) => {
    setServerError(null);
    if (fileCount(data.images) < 1) {
      setServerError(PROPERTY_VALIDATION.IMAGE_REQUIRED);
      return;
    }
    try {
      await createProperty(data);
      toast.success(PROPERTY_MESSAGES.CREATE_SUCCESS);
      router.push(ROUTES.DASHBOARD_PROPERTIES);
      router.refresh();
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.CREATE_FAILED);
    }
  };

  const onUpdate = async (data: PropertyFormData) => {
    setServerError(null);
    // Existing images kept after removals + newly picked files must leave >= 1 image.
    if (visibleImages.length + fileCount(data.images) < 1) {
      setServerError(PROPERTY_VALIDATION.IMAGE_REQUIRED);
      return;
    }
    try {
      await updateProperty(id, data, removeImageIds);
      toast.success(PROPERTY_MESSAGES.UPDATE_SUCCESS);
      router.push(ROUTES.DASHBOARD_PROPERTIES);
      router.refresh();
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : PROPERTY_MESSAGES.UPDATE_FAILED);
    }
  };

  const markImageForRemoval = (imageId: string) => setRemoveImageIds((prev) => [...prev, imageId]);
  const visibleImages = existingImages.filter((img) => !removeImageIds.includes(img.id));

  return {
    user,
    isLoading,
    loading,
    serverError,
    loadError,
    retryLoad,
    initial,
    visibleImages,
    onCreate,
    onUpdate,
    markImageForRemoval,
  };
}
