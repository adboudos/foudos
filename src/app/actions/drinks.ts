"use server";

import { createDrink, updateDrink, deleteDrink } from "@/lib/db/drinks";
import type { Drink } from "@/types/drink";
import { revalidatePath } from "next/cache";
import { requireWriter } from "@/lib/access";
import { generateSlug, nameError } from "@/lib/slug";

// The form checks this too; repeated here so a blank recipe can't be saved
// by calling the action directly.
function requireName(drink: Drink) {
  const invalidName = nameError(drink.name);
  if (invalidName) throw new Error(invalidName);
  if (!drink.slug || drink.slug !== generateSlug(drink.name)) {
    throw new Error("The recipe's web address doesn't match its name.");
  }
}

function revalidateDrinkList() {
  revalidatePath("/");
  revalidatePath("/drinks");
}

export async function updateDrinkAction(slug: string, drink: Drink) {
  await requireWriter();
  requireName(drink);

  const updatedDrink = await updateDrink(slug, drink);

  revalidateDrinkList();
  revalidatePath(`/drinks/${slug}`);
  revalidatePath(`/drinks/${drink.slug}`);

  return updatedDrink;
}

export async function deleteDrinkAction(slug: string) {
  await requireWriter();

  const result = await deleteDrink(slug);

  revalidateDrinkList();
  revalidatePath(`/drinks/${slug}`);

  return result;
}

export async function createDrinkAction(drink: Drink) {
  await requireWriter();
  requireName(drink);

  const newDrink = await createDrink(drink);

  revalidateDrinkList();

  return newDrink;
}
