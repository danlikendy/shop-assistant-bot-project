import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { Markup, Telegraf, type Context } from "telegraf";
import { ShopApi, type ApiProduct } from "./apiClient.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? "";
const API_URL = process.env.API_URL ?? "http://localhost:4000";
const SITE_URL = (process.env.SITE_URL ?? process.env.PUBLIC_WEB_URL ?? "http://localhost:5173").replace(/\/$/, "");
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL ?? "shop@ssk.finuniversity.ru";

// Telegram не принимает localhost в URL-кнопках — в dev-режиме используем callback
const isLocalSite = /localhost|127\.0\.0\.1/.test(SITE_URL);
function siteBtn(label: string, href: string) {
  return isLocalSite
    ? Markup.button.callback(label + " (нет в сети)", "noop")
    : Markup.button.url(label, href);
}

if (!BOT_TOKEN) {
  console.error(
    "✖ TELEGRAM_BOT_TOKEN is not set. Copy .env.example to .env and add your token from @BotFather.",
  );
  process.exit(1);
}

const api = new ShopApi(API_URL);
const bot = new Telegraf(BOT_TOKEN);

// ────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────
const rub = (n: number) =>
  new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(n);

function escapeMd(text: string): string {
  return text.replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, (m) => `\\${m}`);
}

function productUrl(slug: string): string {
  return `${SITE_URL}/catalog/${slug}`;
}

function orderStatusEmoji(status: string): string {
  switch (status) {
    case "ready":      return "📦";
    case "processing": return "⏳";
    case "completed":  return "✅";
    case "cancelled":  return "✖";
    default:           return "📝";
  }
}

// ────────────────────────────────────────────────────────────────────
// Keyboards
// ────────────────────────────────────────────────────────────────────
function mainMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.callback("🔥 Хиты продаж", "popular"), Markup.button.callback("✨ Новинки", "new")],
    [Markup.button.callback("🗂 Каталог по категориям", "categories")],
    [Markup.button.callback("📦 Статус заказа", "order_help"), Markup.button.callback("❓ Помощь", "help")],
    [siteBtn("🛒 Перейти в магазин", SITE_URL)],
  ]);
}

function backToMenu() {
  return Markup.inlineKeyboard([[Markup.button.callback("← В меню", "menu")]]);
}

function productKeyboard(p: ApiProduct) {
  return Markup.inlineKeyboard([
    [siteBtn("🛒 Открыть на сайте", productUrl(p.slug))],
    [Markup.button.callback(`📊 Наличие по ${p.sku}`, `stock:${p.sku}`)],
    [Markup.button.callback("← В меню", "menu")],
  ]);
}

// ────────────────────────────────────────────────────────────────────
// Formatters
// ────────────────────────────────────────────────────────────────────
function productCardText(p: ApiProduct): string {
  const badge = p.badges.length ? ` · ${p.badges.join(" · ")}` : "";
  const price = p.oldPriceRub
    ? `${rub(p.priceRub)} <s>${rub(p.oldPriceRub)}</s>`
    : rub(p.priceRub);
  return [
    `<b>${p.name}</b>`,
    `<i>${p.brand}${badge}</i>`,
    "",
    p.shortDescription,
    "",
    `💰 ${price}`,
    `⭐ ${p.rating.toFixed(1).replace(".", ",")} · ${p.reviewsCount} отзывов`,
    `📦 Артикул: <code>${p.sku}</code>`,
  ].join("\n");
}

function miniProductLine(p: ApiProduct, idx: number): string {
  const tag = p.badges.includes("HIT") ? "🔥" : p.badges.includes("NEW") ? "✨" : p.badges.includes("SALE") ? "🔻" : "•";
  return `${tag} <b>${idx}.</b> ${p.name} — ${rub(p.priceRub)}\n   <code>${p.sku}</code> · ⭐ ${p.rating.toFixed(1)}`;
}

// ────────────────────────────────────────────────────────────────────
// Commands
// ────────────────────────────────────────────────────────────────────
bot.start(async (ctx) => {
  const name = ctx.from?.first_name ?? "спортсмен";
  await ctx.replyWithHTML(
    [
      `<b>Добро пожаловать в магазин Студенческого спортивного клуба, ${name}!</b>`,
      "",
      "Этот бот помогает в магазине клуба круглосуточно:",
      "",
      "• покажет статус заказа — пришлите номер SSK-2026-XXXX",
      "• проверит наличие — пришлите артикул (например <code>SSK-APR-001</code>)",
      "• подскажет по доставке, возврату, размерной сетке",
      "• подберёт товары — напишите запрос (например «футболка M»)",
      "",
      "Выберите действие или напишите сообщение.",
    ].join("\n"),
    mainMenu(),
  );
});

bot.help(async (ctx) => {
  await ctx.replyWithHTML(
    [
      "<b>Как пользоваться</b>",
      "",
      "<b>Статус заказа</b> — пришлите номер: <code>SSK-2026-1042</code>",
      "<b>Наличие</b> — пришлите артикул: <code>SSK-APR-001</code>",
      "<b>Поиск</b> — напишите название или категорию: «кроссовки», «футболка белая»",
      "<b>FAQ</b> — спросите о доставке, возврате, оплате, гарантии или размере",
      "",
      "<b>Команды</b>",
      "/menu — главное меню",
      "/popular — хиты продаж",
      "/new — новинки",
      "/support — связаться с оператором",
    ].join("\n"),
    mainMenu(),
  );
});

bot.command("menu", (ctx) => ctx.replyWithHTML("Главное меню:", mainMenu()));

bot.command("popular", async (ctx) => showPopular(ctx));
bot.command("new", async (ctx) => showNew(ctx));

bot.command("support", async (ctx) => {
  await ctx.replyWithHTML(
    [
      "<b>Связь с оператором</b>",
      "",
      `Напишите письмо на <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> — мы фиксируем обращение в тикет и отвечаем в рабочие часы (вт–пт 12:00–19:00).`,
      "",
      "Если вопрос срочный, опишите его здесь — бот передаст контекст диалога оператору.",
    ].join("\n"),
    backToMenu(),
  );
});

// ────────────────────────────────────────────────────────────────────
// Callback queries
// ────────────────────────────────────────────────────────────────────
bot.action("menu", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText("Главное меню:", { ...mainMenu(), parse_mode: "HTML" });
});

bot.action("popular", async (ctx) => {
  await ctx.answerCbQuery();
  await showPopular(ctx);
});

bot.action("new", async (ctx) => {
  await ctx.answerCbQuery();
  await showNew(ctx);
});

bot.action("categories", async (ctx) => {
  await ctx.answerCbQuery();
  const cats = await api.categories().catch(() => []);
  if (cats.length === 0) {
    await ctx.reply("Категории недоступны. Попробуйте позже.", backToMenu());
    return;
  }
  const buttons = cats.map((c) => [Markup.button.callback(c.name, `cat:${c.slug}`)]);
  buttons.push([Markup.button.callback("← В меню", "menu")]);
  await ctx.editMessageText("<b>Категории</b>\nВыберите раздел:", {
    parse_mode: "HTML",
    ...Markup.inlineKeyboard(buttons),
  });
});

bot.action(/^cat:(.+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  const slug = ctx.match[1];
  const items = await api.products({ category: slug }).catch(() => []);
  if (items.length === 0) {
    await ctx.reply("В этой категории пока нет товаров.", backToMenu());
    return;
  }
  const top = items.slice(0, 6);
  const text = [
    `<b>Категория</b>: ${slug}`,
    `Найдено ${items.length} позиций. Топ-6:`,
    "",
    ...top.map((p, i) => miniProductLine(p, i + 1)),
    "",
    `Откройте товар по артикулу (например <code>${top[0].sku}</code>) или посмотрите на сайте.`,
  ].join("\n");
  await ctx.replyWithHTML(text, Markup.inlineKeyboard([
    [siteBtn("🛒 Открыть каталог", `${SITE_URL}/catalog?category=${slug}`)],
    [Markup.button.callback("← К категориям", "categories"), Markup.button.callback("В меню", "menu")],
  ]));
});

bot.action(/^stock:(.+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  const sku = ctx.match[1];
  await sendStock(ctx, sku);
});

bot.action("help", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    [
      "<b>Как пользоваться</b>",
      "",
      "<b>Статус заказа</b> — пришлите номер: <code>SSK-2026-1042</code>",
      "<b>Наличие</b> — пришлите артикул: <code>SSK-APR-001</code>",
      "<b>Поиск</b> — просто напишите что ищете",
      "<b>FAQ</b> — спросите о доставке, возврате, оплате, гарантии, размере",
    ].join("\n"),
    { parse_mode: "HTML", ...mainMenu() },
  );
});

bot.action("order_help", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    [
      "<b>Статус заказа</b>",
      "",
      "Пришлите номер заказа в формате <code>SSK-2026-XXXX</code>.",
      "Например: <code>SSK-2026-1042</code>",
      "",
      "Если номер утерян — напишите свой e-mail, оператор восстановит.",
    ].join("\n"),
    { parse_mode: "HTML", ...backToMenu() },
  );
});

// ────────────────────────────────────────────────────────────────────
// Product listings
// ────────────────────────────────────────────────────────────────────
async function showPopular(ctx: Context) {
  const items = await api.popular(6).catch(() => []);
  if (!items.length) { await ctx.reply("Пока нет данных.", backToMenu()); return; }
  await ctx.replyWithHTML(
    [
      "<b>🔥 Хиты продаж клуба</b>",
      "",
      ...items.map((p, i) => miniProductLine(p, i + 1)),
      "",
      "Пришлите артикул или название, чтобы узнать подробнее.",
    ].join("\n"),
    Markup.inlineKeyboard([
      [siteBtn("🛒 Открыть каталог", `${SITE_URL}/catalog?sort=popular`)],
      [Markup.button.callback("← В меню", "menu")],
    ]),
  );
}

async function showNew(ctx: Context) {
  const items = await api.newArrivals(6).catch(() => []);
  if (!items.length) { await ctx.reply("Новинок пока нет.", backToMenu()); return; }
  await ctx.replyWithHTML(
    [
      "<b>✨ Новинки</b>",
      "",
      ...items.map((p, i) => miniProductLine(p, i + 1)),
    ].join("\n"),
    Markup.inlineKeyboard([
      [siteBtn("🛒 Смотреть новинки", `${SITE_URL}/catalog?sort=new`)],
      [Markup.button.callback("← В меню", "menu")],
    ]),
  );
}

// ────────────────────────────────────────────────────────────────────
// Text message router
// ────────────────────────────────────────────────────────────────────
bot.on("text", async (ctx) => {
  const text = ctx.message.text.trim();
  if (text.startsWith("/")) return;

  // 1. Order number  SSK-YYYY-NNNN
  const orderMatch = text.match(/\bSSK-\d{4}-\d{3,}\b/i);
  if (orderMatch) {
    await sendOrder(ctx, orderMatch[0].toUpperCase());
    return;
  }

  // 2. SKU pattern  SSK-XXX-NNN
  const skuMatch = text.match(/\bSSK-[A-Z]{3}-\d{3}\b/i);
  if (skuMatch) {
    await sendStock(ctx, skuMatch[0].toUpperCase());
    return;
  }

  // 3. Knowledge snippet
  const snippet = await api.knowledgeSnippet(text).catch(() => null);
  if (snippet?.text) {
    await ctx.reply(snippet.text, backToMenu());
    return;
  }

  // 4. Search as last resort
  const results = await api.products({ q: text }).catch(() => []);
  if (results.length > 0) {
    const top = results.slice(0, 5);
    await ctx.replyWithHTML(
      [
        `<b>Нашёл ${results.length} товаров по запросу «${escapeHtml(text)}»</b>`,
        "",
        ...top.map((p, i) => miniProductLine(p, i + 1)),
        "",
        `Пришлите артикул (например <code>${top[0].sku}</code>) для деталей.`,
      ].join("\n"),
      Markup.inlineKeyboard([
        [siteBtn("🛒 Открыть поиск", `${SITE_URL}/catalog?q=${encodeURIComponent(text)}`)],
        [Markup.button.callback("← В меню", "menu")],
      ]),
    );
    return;
  }

  // 5. Escalation fallback
  await ctx.replyWithHTML(
    [
      "Не нашёл точного ответа в базе знаний и каталоге.",
      "",
      "Вы можете:",
      "• Открыть <b>главное меню</b> и выбрать раздел",
      "• Написать оператору: /support",
      "• Попробовать более конкретный запрос (например, название товара или категорию)",
    ].join("\n"),
    mainMenu(),
  );
});

// ────────────────────────────────────────────────────────────────────
// Order detail
// ────────────────────────────────────────────────────────────────────
async function sendOrder(ctx: Context, num: string) {
  try {
    const o = await api.order(num);
    const itemsText = o.items
      .map((it) => `  • ${it.name} (${it.size}, ×${it.qty}) — ${rub(it.priceRub * it.qty)}`)
      .join("\n");
    const last = o.timeline[o.timeline.length - 1];
    await ctx.replyWithHTML(
      [
        `${orderStatusEmoji(o.status)} <b>Заказ ${o.orderNumber}</b>`,
        `Статус: <b>${o.statusLabel}</b>`,
        "",
        o.statusDetail,
        "",
        `<b>Состав:</b>`,
        itemsText,
        "",
        `<b>Итого:</b> ${rub(o.totalRub)}`,
        `<b>Пункт выдачи:</b> ${o.pickupPoint}`,
        last ? `<b>Последнее событие:</b> ${last.status} · ${last.detail}` : "",
      ].filter(Boolean).join("\n"),
      Markup.inlineKeyboard([
        [siteBtn("Открыть на сайте", `${SITE_URL}/orders?n=${encodeURIComponent(num)}`)],
        [Markup.button.callback("← В меню", "menu")],
      ]),
    );
  } catch {
    await ctx.replyWithHTML(
      `Заказ <code>${escapeHtml(num)}</code> не найден. Проверьте номер (пример: <code>SSK-2026-1042</code>).`,
      backToMenu(),
    );
  }
}

// ────────────────────────────────────────────────────────────────────
// Stock by SKU
// ────────────────────────────────────────────────────────────────────
async function sendStock(ctx: Context, sku: string) {
  try {
    const s = await api.stock(sku);
    // Try to find the product too for rich output
    const all = await api.products().catch(() => []);
    const p = all.find((x) => x.sku.toUpperCase() === sku.toUpperCase());

    if (p) {
      const level = s.quantity === 0 ? "🔴 нет в наличии" : s.quantity < 10 ? `🟡 заканчивается — ${s.quantity} шт.` : `🟢 ${s.quantity} шт.`;
      await ctx.replyWithHTML(
        [
          productCardText(p),
          "",
          `<b>Склад:</b> ${s.warehouse}`,
          `<b>Наличие:</b> ${level}`,
        ].join("\n"),
        productKeyboard(p),
      );
    } else {
      await ctx.replyWithHTML(
        `<b>${sku}</b>\nНа складе ${s.quantity} шт. (${s.warehouse})`,
        backToMenu(),
      );
    }
  } catch {
    await ctx.replyWithHTML(
      `Артикул <code>${escapeHtml(sku)}</code> не найден. Пример: <code>SSK-APR-001</code>`,
      backToMenu(),
    );
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c] || c));
}

// ────────────────────────────────────────────────────────────────────
// Launch
// ────────────────────────────────────────────────────────────────────
// no-op handler for disabled site-buttons in local dev
bot.action("noop", (ctx) => ctx.answerCbQuery("Сайт доступен только локально"));

bot.catch((err) => {
  console.error("Bot error:", err);
});

bot.launch().then(() => {
  console.log(`✓ Bot is running. API: ${API_URL}`);
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
