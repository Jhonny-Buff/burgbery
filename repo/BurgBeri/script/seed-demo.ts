import { db, pool } from "../server/db";
import {
  categories,
  customers,
  orders,
  products,
} from "../shared/schema";

const demoCategories = [
  { name: "Бургеры", sortOrder: 5 },
];

const demoProducts = [
  {
    name: "Классический бургер",
    description: "Сочная говяжья котлета, свежие овощи и фирменный соус.",
    fullDescription:
      "Классический бургер на мягкой булочке с кунжутом, сочной говяжьей котлетой, свежими овощами и фирменным соусом.",
    ingredients: "Булочка с кунжутом, говяжья котлета, томат, салат, красный лук, фирменный соус.",
    price: 349,
    weight: "280 г",
    image:
      "https://images.unsplash.com/photo-1550949875-181c4577566b?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: false,
  },
  {
    name: "Чизбургер",
    description: "Говяжья котлета, расплавленный чеддер и огурчики.",
    fullDescription:
      "Сбалансированный чизбургер с говяжьей котлетой, расплавленным сыром чеддер, маринованными огурцами и соусом.",
    ingredients: "Булочка, говяжья котлета, сыр чеддер, маринованные огурцы, лук, соус.",
    price: 399,
    weight: "300 г",
    image:
      "https://images.unsplash.com/photo-1639020715363-c785c1760878?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: true,
  },
  {
    name: "Двойной бургер",
    description: "Две котлеты, двойной сыр и насыщенный вкус гриля.",
    fullDescription:
      "Большой бургер для тех, кто любит основательно поесть: две говяжьи котлеты, двойной сыр и фирменный соус.",
    ingredients: "Булочка, две говяжьи котлеты, двойной чеддер, красный лук, соус.",
    price: 499,
    weight: "380 г",
    image:
      "https://images.unsplash.com/photo-1639020715113-996f7f8f2999?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: true,
  },
  {
    name: "Бургер с беконом",
    description: "Хрустящий бекон, сыр и карамелизированный лук.",
    fullDescription:
      "Сытный бургер с говяжьей котлетой, хрустящим беконом, сыром и сладковатым карамелизированным луком.",
    ingredients: "Булочка, говяжья котлета, бекон, сыр, карамелизированный лук, соус BBQ.",
    price: 459,
    weight: "330 г",
    image:
      "https://images.unsplash.com/photo-1639020715363-c785c1760878?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: false,
  },
  {
    name: "Криспи Чикен",
    description: "Хрустящая курица, салат и свежий огурец.",
    fullDescription:
      "Бургер с хрустящим куриным филе, свежим салатом, огурцом и нежным соусом.",
    ingredients: "Булочка, куриное филе в панировке, салат, огурец, томат, соус.",
    price: 379,
    weight: "310 г",
    image:
      "https://images.unsplash.com/photo-1778449690398-25637cfdb822?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: false,
  },
  {
    name: "BBQ Burger",
    description: "Говядина, копчёный BBQ-соус и хрустящий лук.",
    fullDescription:
      "Бургер с говяжьей котлетой, копчёным соусом BBQ, хрустящим луком и ломтиком сыра.",
    ingredients: "Булочка, говяжья котлета, сыр, хрустящий лук, соус BBQ, салат.",
    price: 449,
    weight: "320 г",
    image:
      "https://images.unsplash.com/photo-1550949875-181c4577566b?auto=format&fit=crop&w=1200&q=85",
    isActive: true,
    isNew: false,
  },
];

function assertSafeDemoTarget() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Demo seeding is disabled when NODE_ENV=production.");
  }

  if (process.env.DEMO_SEED_CONFIRM !== "YES") {
    throw new Error(
      'Set DEMO_SEED_CONFIRM=YES to confirm that this is a disposable demo database.',
    );
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL must point to a local demo PostgreSQL database.");
  }

  let hostname: string;
  try {
    hostname = new URL(connectionString).hostname.replace(/^\\[|\\]$/g, "");
  } catch {
    throw new Error("DATABASE_URL is not a valid PostgreSQL connection URL.");
  }

  if (!["localhost", "127.0.0.1", "::1"].includes(hostname)) {
    throw new Error(
      `Refusing to seed non-local database host "${hostname}". Use a local disposable database.`,
    );
  }
}

async function seedDemoCatalog() {
  assertSafeDemoTarget();

  await db.transaction(async (tx) => {
    const [existingProduct] = await tx.select({ id: products.id }).from(products).limit(1);
    const [existingOrder] = await tx.select({ id: orders.id }).from(orders).limit(1);
    const [existingCustomer] = await tx.select({ id: customers.id }).from(customers).limit(1);

    if (existingProduct || existingOrder || existingCustomer) {
      throw new Error(
        "The database already contains products, orders, or customers. Demo data was not added.",
      );
    }

    const existingCategories = await tx.select().from(categories);
    const categoryIds = new Map(
      existingCategories.map((category) => [category.name, category.id]),
    );

    for (const category of demoCategories) {
      if (!categoryIds.has(category.name)) {
        const [created] = await tx
          .insert(categories)
          .values({
            name: category.name,
            sortOrder: category.sortOrder,
            isActive: true,
          })
          .returning({ id: categories.id });

        categoryIds.set(category.name, created.id);
      }
    }

    const burgerCategoryId = categoryIds.get("Бургеры");
    if (!burgerCategoryId) {
      throw new Error('Could not create or find the "Бургеры" category.');
    }

    await tx.insert(products).values(
      demoProducts.map((product) => ({
        ...product,
        categoryId: burgerCategoryId,
      })),
    );
  });

  console.log(`Demo catalog created: ${demoProducts.length} burger products.`);
  console.log("No demo customers or orders were created.");
}

seedDemoCatalog()
  .catch((error: unknown) => {
    console.error("Demo catalog seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
