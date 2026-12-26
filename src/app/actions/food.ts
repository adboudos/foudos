"use server";

import { createFood, updateFood, deleteFood } from "@/lib/db/food";
import type { Food } from "@/types/food";
import { revalidatePath } from "next/cache";
import { requireWriter } from "@/lib/access";
import { generateSlug, nameError } from "@/lib/slug";

// The form checks this too; repeated here so a blank recipe can't be saved
// by calling the action directly.
function requireName(food: Food) {
  const invalidName = nameError(food.name);
  if (invalidName) throw new Error(invalidName);
  if (!food.slug || food.slug !== generateSlug(food.name)) {
    throw new Error("The recipe's web address doesn't match its name.");
  }
}

function revalidateFoodList() {
  revalidatePath("/");
  revalidatePath("/food");
}

export async function updateFoodAction(slug: string, food: Food) {
  await requireWriter();
  requireName(food);

  const updatedFood = await updateFood(slug, food);

  revalidateFoodList();
  revalidatePath(`/food/${slug}`);
  revalidatePath(`/food/${food.slug}`);

  return updatedFood;
}

export async function deleteFoodAction(slug: string) {
  await requireWriter();

  const result = await deleteFood(slug);

  revalidateFoodList();
  revalidatePath(`/food/${slug}`);

  return result;
}

export async function createFoodAction(food: Food) {
  await requireWriter();
  requireName(food);

  const newFood = await createFood(food);

  revalidateFoodList();

  return newFood;
}